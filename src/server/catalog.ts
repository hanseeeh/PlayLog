import "server-only";
import { cacheLife } from "next/cache";
import { connection } from "next/server";
import {
  findSavedGames,
  readCover,
  readGame,
  readList,
  readTags,
  saveCover,
  saveGame,
  saveList,
  saveTags,
} from "@/server/game-store";
import {
  MAX_PAGES,
  PAGE_SIZE,
  type Game,
  type GameDetail,
  type GamePage,
  type GameQuery,
  type LibraryDefaults,
  type SourceGame,
  type Tag,
} from "@/lib/games";
import { fetchGame, fetchGames, fetchSteamAppId, fetchTags } from "@/server/rawg";
import { findSteamApp, getSteamCover } from "@/server/steam";

const RECOMMENDED_COVERS = 6;

type Loaded<T> = { value: T; live: boolean };

async function savedFirst<T>(
  saved: { value: T; fresh: boolean } | null,
  load: () => Promise<T>,
  fallback?: () => Promise<T | null>,
): Promise<Loaded<T>> {
  if (saved?.fresh) return { value: saved.value, live: true };
  try {
    return { value: await load(), live: true };
  } catch (error) {
    const value = saved ? saved.value : ((await fallback?.()) ?? null);
    if (value === null && !saved) throw error;
    return { value: value as T, live: false };
  }
}

function withoutStats({ id, slug, title, image, released, rating, platforms, genres }: SourceGame): Game {
  return { id, slug, title, image, released, rating, platforms, genres };
}

export async function searchGames(query: GameQuery): Promise<GamePage> {
  'use cache';

  const { value, live } = await savedFirst(
    await readList(query),
    async () => {
      const { total, games } = await fetchGames(query);
      await saveList(query, total, games);
      return { total, games: games.map(withoutStats) };
    },
    () => findSavedGames(query),
  );
  if (live) cacheLife("hours");
  else cacheLife("minutes");

  const { total } = value;
  const { page } = query;
  let { games } = value;
  if (page > 1 && games.length > 0 && games.length < PAGE_SIZE) {
    const ids = new Set(games.map(({ id }) => id));
    const previous = await searchGames({ ...query, page: page - 1 });
    games = [...previous.games.filter(({ id }) => !ids.has(id)), ...games].slice(-PAGE_SIZE);
  }
  return { total, page, totalPages: Math.min(Math.ceil(total / PAGE_SIZE), MAX_PAGES), games };
}

export async function getGame(slug: string): Promise<GameDetail | null> {
  'use cache';

  const { value, live } = await savedFirst<GameDetail | null>(await readGame(slug), async () => {
    const found = await fetchGame(slug);
    if (!found) return null;
    await saveGame(found.game, found.extras);
    return { ...withoutStats(found.game), ...found.extras };
  });
  if (live) cacheLife("days");
  else cacheLife("minutes");
  return value;
}

export async function getCover(id: number, title: string): Promise<string | null> {
  'use cache';

  const { value, live } = await savedFirst<string | null>(await readCover(id), async () => {
    const appId = (await fetchSteamAppId(id)) ?? (await findSteamApp(title));
    const cover = appId ? await getSteamCover(appId) : null;
    await saveCover(id, title, cover);
    return cover;
  });
  if (live) cacheLife("weeks");
  else cacheLife("minutes");
  return value;
}

async function getTags(kind: "platforms" | "genres"): Promise<Tag[]> {
  'use cache';

  const { value, live } = await savedFirst(await readTags(kind), async () => {
    const tags = await fetchTags(kind === "platforms" ? "/platforms/lists/parents" : "/genres");
    await saveTags(kind, tags);
    return tags;
  });
  if (live) cacheLife("weeks");
  else cacheLife("minutes");
  return value;
}

export const getPlatforms = () => getTags("platforms");
export const getGenres = () => getTags("genres");

export function withCovers(games: Game[]): Promise<Game[]> {
  return Promise.all(
    games.map(async (game) => {
      if (game.cover !== undefined) return game;
      return { ...game, cover: await getCover(game.id, game.title).catch(() => undefined) };
    }),
  );
}

export async function loadWithRetry<T>(load: () => Promise<T>): Promise<T | null> {
  try {
    return await load();
  } catch {
    await connection();
    return load().catch(() => null);
  }
}

export async function getLibraryDefaults(): Promise<LibraryDefaults> {
  const [newest, recommended, platforms, genres] = await Promise.all([
    searchGames({ sort: "newest", page: 1 }),
    searchGames({ sort: "recommended", page: 1 }),
    getPlatforms(),
    getGenres(),
  ]);
  const [newGames, topGames] = await Promise.all([
    withCovers(newest.games),
    withCovers(recommended.games.slice(0, RECOMMENDED_COVERS)),
  ]);
  return {
    newest: { ...newest, games: newGames },
    recommended: { ...recommended, games: [...topGames, ...recommended.games.slice(RECOMMENDED_COVERS)] },
    platforms,
    genres,
  };
}

export async function respond<T>(load: () => Promise<T | null>) {
  await connection();
  if (!process.env.RAWG_API_KEY && !process.env.DATABASE_URL) {
    return Response.json({ error: "RAWG_API_KEY is missing from .env.local." }, { status: 503 });
  }
  try {
    const data = await load();
    if (data === null) return Response.json({ error: "Game not found." }, { status: 404 });
    return Response.json(data);
  } catch (error) {
    console.error(error);
    return Response.json({ error: "The game database is not responding. Try again in a moment." }, { status: 502 });
  }
}
