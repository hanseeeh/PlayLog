import "server-only";
import {
  daysAgo,
  NEW_RELEASE_DAYS,
  PAGE_SIZE,
  TOP_METACRITIC,
  type GameExtras,
  type GameQuery,
  type Sort,
  type SourceGame,
  type Tag,
} from "@/lib/games";
import { toWords } from "@/lib/words";

const BASE_URL = "https://api.rawg.io/api";
const STEAM_STORE_ID = 1;
const HIDDEN_TAG = /hentai/;
const ORDERING: Record<Sort, string> = {
  newest: "-released",
  popular: "-added",
  rated: "-metacritic",
  recommended: "-added",
};

type RawgGame = {
  id: number;
  slug: string;
  name: string;
  released: string | null;
  background_image: string | null;
  rating: number | null;
  added?: number | null;
  metacritic?: number | null;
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

function toGame(game: RawgGame): SourceGame {
  return {
    id: game.id,
    slug: game.slug,
    title: game.name,
    image: game.background_image,
    released: game.released,
    rating: game.rating || null,
    added: game.added ?? 0,
    metacritic: game.metacritic ?? null,
    platforms: (game.parent_platforms ?? []).map(({ platform }) => toTag(platform)),
    genres: (game.genres ?? []).map(toTag),
  };
}

function titleMatchesFirst(games: SourceGame[], search: string) {
  const words = toWords(search);
  const matches = ({ title }: SourceGame) => {
    const titleWords = toWords(title);
    return words.every((word) => titleWords.some((titleWord) => titleWord.startsWith(word)));
  };
  if (!games[0] || !matches(games[0])) return games;
  return [...games.filter(matches), ...games.filter((game) => !matches(game))];
}

export async function fetchGames(query: GameQuery): Promise<{ total: number; games: SourceGame[] }> {
  const { search, platform, genre, year, sort = "popular", page } = query;
  const params: Record<string, string> = { page: String(page), page_size: String(PAGE_SIZE), ordering: ORDERING[sort] };
  if (platform) params.parent_platforms = String(platform);
  if (genre) params.genres = genre;
  if (year) params.dates = `${year}-01-01,${year}-12-31`;
  else if (sort === "newest") params.dates = `1950-01-01,${daysAgo(0)}`;
  if (sort === "recommended") params.metacritic = `${TOP_METACRITIC},100`;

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
  let results = data?.results ?? [];
  if (!search && results.some(isHidden)) {
    const next = data?.next ? await load({ ...extra, page: String(page + 1) }) : null;
    results = [...results, ...(next?.results ?? [])].filter((game) => !isHidden(game)).slice(0, PAGE_SIZE);
  }
  const games = [...new Map(results.map((game) => [game.id, toGame(game)])).values()];
  return { total: data?.count ?? 0, games: search && sort === "popular" ? titleMatchesFirst(games, search) : games };
}

export async function fetchGame(slug: string): Promise<{ game: SourceGame; extras: GameExtras } | null> {
  const data = await request<RawgDetail>(`/games/${encodeURIComponent(slug)}`);
  if (!data) return null;
  return {
    game: toGame(data),
    extras: {
      description: data.description_raw ?? "",
      website: data.website || null,
      developers: (data.developers ?? []).map(({ name }) => name),
      publishers: (data.publishers ?? []).map(({ name }) => name),
    },
  };
}

export async function fetchSteamAppId(id: number): Promise<number | null> {
  const data = await request<RawgList<{ store_id: number; url: string }>>(`/games/${id}/stores`);
  const store = data?.results.find(({ store_id }) => store_id === STEAM_STORE_ID);
  const appId = store?.url.match(/\/app\/(\d+)/)?.[1];
  return appId ? Number(appId) : null;
}

export async function fetchTags(path: "/platforms/lists/parents" | "/genres"): Promise<Tag[]> {
  const data = await request<RawgList<Tag>>(path);
  return (data?.results ?? []).map(toTag);
}
