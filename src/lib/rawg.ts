import { cacheLife } from "next/cache";
import { connection } from "next/server";
import {
  MAX_PAGES,
  PAGE_SIZE,
  type Game,
  type GameDetail,
  type GamePage,
  type GameQuery,
  type LibraryDefaults,
  type Sort,
  type Tag,
} from "@/lib/games";
import { findSteamApp, getSteamCover } from "@/lib/steam";
import { toWords } from "@/lib/words";

const BASE_URL = "https://api.rawg.io/api";
const STEAM_STORE_ID = 1;

const RECOMMENDED_COVERS = 6;
const NEW_RELEASE_DAYS = 180;
const HIDDEN_TAG = /hentai/;
const ORDERING: Record<Sort, string> = {
  newest: "-released",
  popular: "-added",
  rated: "-metacritic",
  recommended: "-added",
};

const daysAgo = (days: number) => new Date(Date.now() - days * 86_400_000).toISOString().slice(0, 10);

type RawgGame = {
  id: number;
  slug: string;
  name: string;
  released: string | null;
  background_image: string | null;
  rating: number | null;
  parent_platforms?: { platform: Tag }[] | null;
  genres?: Tag[] | null;
  tags?: Tag[] | null;
};

type RawgDetail = RawgGame & {
  description_raw?: string;
  website?: string;
  developers?: Tag[];
  publishers?: Tag[];
};

type RawgList<T> = { count: number; next: string | null; results: T[] };

async function request<T>(path: string, params: Record<string, string> = {}): Promise<T | null> {
  const query = new URLSearchParams({ ...params, key: process.env.RAWG_API_KEY ?? "" });
  const response = await fetch(`${BASE_URL}${path}?${query}`, { signal: AbortSignal.timeout(10000) });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`RAWG responded with ${response.status}`);
  return response.json();
}

function toTag({ id, name, slug }: Tag): Tag {
  return { id, name, slug };
}

function isHidden({ tags }: RawgGame) {
  return Boolean(tags?.some(({ slug }) => HIDDEN_TAG.test(slug)));
}

function toGame(game: RawgGame): Game {
  return {
    id: game.id,
    slug: game.slug,
    title: game.name,
    image: game.background_image,
    released: game.released,
    rating: game.rating || null,
    platforms: (game.parent_platforms ?? []).map(({ platform }) => toTag(platform)),
    genres: (game.genres ?? []).map(toTag),
  };
}

function titleMatchesFirst(games: Game[], search: string) {
  const words = toWords(search);
  const matches = ({ title }: Game) => {
    const titleWords = toWords(title);
    return words.every((word) => titleWords.some((titleWord) => titleWord.startsWith(word)));
  };
  if (!games[0] || !matches(games[0])) return games;
  return [...games.filter(matches), ...games.filter((game) => !matches(game))];
}

export async function searchGames(query: GameQuery): Promise<GamePage> {
  'use cache';
  cacheLife("hours");

  const { search, platform, genre, year, sort = "popular", page } = query;
  const params: Record<string, string> = { page: String(page), page_size: String(PAGE_SIZE), ordering: ORDERING[sort] };
  if (platform) params.parent_platforms = String(platform);
  if (genre) params.genres = genre;
  if (year) params.dates = `${year}-01-01,${year}-12-31`;
  else if (sort === "newest") params.dates = `1950-01-01,${daysAgo(0)}`;
  if (sort === "recommended") params.metacritic = "80,100";

  const load = (extra: Record<string, string>) => request<RawgList<RawgGame>>("/games", { ...params, ...extra });
  const recent = !search && !year && sort === "newest";
  let extra: Record<string, string> = {};
  if (search) extra = { search, search_precise: "true" };
  if (recent) extra = { dates: `${daysAgo(NEW_RELEASE_DAYS)},${daysAgo(0)}`, ordering: "-added" };
  let data = await load(extra);
  if ((search || recent) && !data?.results.length) {
    extra = search ? { search } : {};
    data = await load(extra);
  }
  const total = data?.count ?? 0;
  let results = data?.results ?? [];
  if (!search && results.some(isHidden)) {
    const next = data?.next ? await load({ ...extra, page: String(page + 1) }) : null;
    results = [...results, ...(next?.results ?? [])].filter((game) => !isHidden(game)).slice(0, PAGE_SIZE);
  }
  let games = results.map(toGame);
  if (search && sort === "popular") games = titleMatchesFirst(games, search);

  if (page > 1 && games.length > 0 && games.length < PAGE_SIZE) {
    const ids = new Set(games.map(({ id }) => id));
    const previous = await searchGames({ ...query, page: page - 1 });
    games = [...previous.games.filter(({ id }) => !ids.has(id)), ...games].slice(-PAGE_SIZE);
  }

  return { total, page, totalPages: Math.min(Math.ceil(total / PAGE_SIZE), MAX_PAGES), games };
}

export async function getGame(slug: string): Promise<GameDetail | null> {
  'use cache';
  cacheLife("days");

  const game = await request<RawgDetail>(`/games/${encodeURIComponent(slug)}`);
  if (!game) return null;
  return {
    ...toGame(game),
    description: game.description_raw ?? "",
    website: game.website || null,
    developers: (game.developers ?? []).map(({ name }) => name),
    publishers: (game.publishers ?? []).map(({ name }) => name),
  };
}

export async function getCover(id: number, title: string): Promise<string | null> {
  'use cache';
  cacheLife("weeks");

  const data = await request<RawgList<{ store_id: number; url: string }>>(`/games/${id}/stores`);
  const store = data?.results.find(({ store_id }) => store_id === STEAM_STORE_ID);
  const linked = store?.url.match(/\/app\/(\d+)/)?.[1];
  const appId = linked ? Number(linked) : await findSteamApp(title);
  return appId ? getSteamCover(appId) : null;
}

export function withCovers(games: Game[]): Promise<Game[]> {
  return Promise.all(
    games.map(async (game) => ({ ...game, cover: await getCover(game.id, game.title).catch(() => undefined) })),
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

export async function getPlatforms(): Promise<Tag[]> {
  'use cache';
  cacheLife("weeks");

  const data = await request<RawgList<Tag>>("/platforms/lists/parents");
  return (data?.results ?? []).map(toTag);
}

export async function getGenres(): Promise<Tag[]> {
  'use cache';
  cacheLife("weeks");

  const data = await request<RawgList<Tag>>("/genres");
  return (data?.results ?? []).map(toTag);
}

export async function respond<T>(load: () => Promise<T | null>) {
  await connection();
  if (!process.env.RAWG_API_KEY) {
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
