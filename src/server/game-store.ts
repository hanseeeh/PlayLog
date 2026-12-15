import "server-only";
import { and, count, desc, eq, gte, ilike, inArray, lt, lte, sql, type SQL } from "drizzle-orm";
import { game, gameList, tagList } from "@/server/db/schema";
import {
  daysAgo,
  NEW_RELEASE_DAYS,
  PAGE_SIZE,
  TOP_METACRITIC,
  type Game,
  type GameDetail,
  type GameExtras,
  type GameQuery,
  type SourceGame,
  type Tag,
} from "@/lib/games";
import { toWords } from "@/lib/words";

const DAY = 86_400_000;
const FRESH = { list: DAY / 4, extras: DAY * 7, cover: DAY * 30, noCover: DAY * 7, tags: DAY * 30 };
const LIST_LIFETIME = DAY * 30;
const RETRY_DELAY = 60_000;

type Saved<T> = { value: T; fresh: boolean };
type Database = typeof import("@/server/db").db;

let pausedUntil = 0;

const isFresh = (date: Date | null, age: number) => Boolean(date && Date.now() - date.getTime() < age);

async function withDatabase<T>(run: (db: Database) => Promise<T>): Promise<T | null> {
  if (!process.env.DATABASE_URL || Date.now() < pausedUntil) return null;
  try {
    const { db } = await import("@/server/db");
    return await run(db);
  } catch (error) {
    pausedUntil = Date.now() + RETRY_DELAY;
    console.error("Game storage is unavailable:", error instanceof Error ? error.message : error);
    return null;
  }
}

function coverOf({ cover, coverCheckedAt }: typeof game.$inferSelect) {
  return isFresh(coverCheckedAt, cover ? FRESH.cover : FRESH.noCover) ? cover : undefined;
}

export function toGame(row: typeof game.$inferSelect): Game {
  const { id, slug, title, image, released, rating, platforms, genres } = row;
  return { id, slug, title, image, cover: coverOf(row), released, rating, platforms, genres };
}

async function upsertGames(db: Database, games: SourceGame[]) {
  if (games.length === 0) return;
  await db
    .insert(game)
    .values(games)
    .onConflictDoUpdate({
      target: game.id,
      set: {
        slug: sql`excluded.slug`,
        title: sql`excluded.title`,
        image: sql`excluded.image`,
        released: sql`excluded.released`,
        rating: sql`excluded.rating`,
        metacritic: sql`excluded.metacritic`,
        added: sql`excluded.added`,
        platforms: sql`excluded.platforms`,
        genres: sql`excluded.genres`,
        updatedAt: sql`now()`,
      },
    });
}

function listKey({ search, platform, genre, year, sort, page }: GameQuery) {
  return JSON.stringify([search?.toLowerCase() ?? "", platform ?? 0, genre ?? "", year ?? 0, sort ?? "popular", page]);
}

export function readList(query: GameQuery): Promise<Saved<{ total: number; games: Game[] }> | null> {
  return withDatabase(async (db) => {
    const [list] = await db
      .select()
      .from(gameList)
      .where(eq(gameList.key, listKey(query)));
    if (!list) return null;
    const rows = list.gameIds.length ? await db.select().from(game).where(inArray(game.id, list.gameIds)) : [];
    const byId = new Map(rows.map((row) => [row.id, toGame(row)]));
    const games = list.gameIds.flatMap((id) => byId.get(id) ?? []);
    return { value: { total: list.total, games }, fresh: isFresh(list.fetchedAt, FRESH.list) };
  });
}

export function saveList(query: GameQuery, total: number, games: SourceGame[]) {
  return withDatabase(async (db) => {
    if (games.length === 0) return;
    const entry = { total, gameIds: games.map(({ id }) => id), fetchedAt: new Date() };
    await upsertGames(db, games);
    await db
      .insert(gameList)
      .values({ key: listKey(query), ...entry })
      .onConflictDoUpdate({ target: gameList.key, set: entry });
    await db.delete(gameList).where(lt(gameList.fetchedAt, new Date(Date.now() - LIST_LIFETIME)));
  });
}

export function findSavedGames(query: GameQuery): Promise<{ total: number; games: Game[] } | null> {
  const { search, platform, genre, year, sort = "popular", page } = query;
  return withDatabase(async (db) => {
    const filters: SQL[] = toWords(search ?? "").map((word) => ilike(game.title, `%${word}%`));
    if (platform) filters.push(sql`${game.platforms} @> ${JSON.stringify([{ id: platform }])}::jsonb`);
    if (genre) filters.push(sql`${game.genres} @> ${JSON.stringify([{ slug: genre }])}::jsonb`);
    if (year) filters.push(gte(game.released, `${year}-01-01`), lte(game.released, `${year}-12-31`));
    if (sort === "newest") filters.push(lte(game.released, daysAgo(0)));
    if (sort === "newest" && !search && !year) filters.push(gte(game.released, daysAgo(NEW_RELEASE_DAYS)));
    if (sort === "recommended") filters.push(gte(game.metacritic, TOP_METACRITIC));

    const order = {
      newest: search || year ? desc(game.released) : desc(game.added),
      popular: desc(game.added),
      rated: sql`${game.metacritic} desc nulls last`,
      recommended: desc(game.added),
    }[sort];
    const where = and(...filters);
    const [{ total }] = await db.select({ total: count() }).from(game).where(where);
    if (total === 0 || (!search && total < PAGE_SIZE)) return null;
    const rows = await db
      .select()
      .from(game)
      .where(where)
      .orderBy(order, game.id)
      .limit(PAGE_SIZE)
      .offset((page - 1) * PAGE_SIZE);
    return rows.length > 0 ? { total, games: rows.map(toGame) } : null;
  });
}

export function readGame(slug: string): Promise<Saved<GameDetail> | null> {
  return withDatabase(async (db) => {
    const [row] = await db.select().from(game).where(eq(game.slug, slug)).limit(1);
    if (!row?.extras) return null;
    return { value: { ...toGame(row), ...row.extras }, fresh: isFresh(row.extrasFetchedAt, FRESH.extras) };
  });
}

export function saveGame(source: SourceGame, extras: GameExtras) {
  return withDatabase(async (db) => {
    await upsertGames(db, [source]);
    await db.update(game).set({ extras, extrasFetchedAt: new Date() }).where(eq(game.id, source.id));
  });
}

export function readCover(id: number): Promise<Saved<string | null> | null> {
  return withDatabase(async (db) => {
    const [row] = await db.select().from(game).where(eq(game.id, id));
    if (!row?.coverCheckedAt) return null;
    return { value: row.cover, fresh: coverOf(row) !== undefined };
  });
}

export function saveCover(id: number, title: string, cover: string | null) {
  return withDatabase((db) =>
    db
      .update(game)
      .set({ cover, coverCheckedAt: new Date() })
      .where(and(eq(game.id, id), eq(game.title, title))),
  );
}

export function readTags(kind: string): Promise<Saved<Tag[]> | null> {
  return withDatabase(async (db) => {
    const [row] = await db.select().from(tagList).where(eq(tagList.kind, kind));
    return row ? { value: row.tags, fresh: isFresh(row.fetchedAt, FRESH.tags) } : null;
  });
}

export function saveTags(kind: string, tags: Tag[]) {
  return withDatabase(async (db) => {
    if (tags.length === 0) return;
    const entry = { tags, fetchedAt: new Date() };
    await db
      .insert(tagList)
      .values({ kind, ...entry })
      .onConflictDoUpdate({ target: tagList.kind, set: entry });
  });
}
