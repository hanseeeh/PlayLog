export const PAGE_SIZE = 24;
export const MAX_PAGES = 400;

export const SORTS = ["newest", "popular", "rated", "recommended"] as const;

export const NEW_RELEASE_DAYS = 180;
export const TOP_METACRITIC = 80;

export const daysAgo = (days: number) => new Date(Date.now() - days * 86_400_000).toISOString().slice(0, 10);

export type Sort = (typeof SORTS)[number];

export type Tag = { id: number; name: string; slug: string };

export type Game = {
  id: number;
  slug: string;
  title: string;
  image: string | null;
  cover?: string | null;
  released: string | null;
  rating: number | null;
  platforms: Tag[];
  genres: Tag[];
};

export type GameExtras = {
  description: string;
  website: string | null;
  developers: string[];
  publishers: string[];
};

export type GameDetail = Game & GameExtras;

export type SourceGame = Omit<Game, "cover"> & { added: number; metacritic: number | null };

export type GamePage = { total: number; page: number; totalPages: number; games: Game[] };

export type LibraryDefaults = { newest: GamePage; recommended: GamePage; platforms: Tag[]; genres: Tag[] };

export type GameQuery = {
  search?: string;
  platform?: number;
  genre?: string;
  year?: number;
  sort?: Sort;
  page: number;
};

export const STATUSES = ["Playing", "Completed", "Backlog", "Dropped", "Wishlist"] as const;

export type Status = (typeof STATUSES)[number];

export type PlayLog = {
  rating: number | null;
  hours: number | null;
  platform: string | null;
  startedOn: string | null;
  finishedOn: string | null;
  note: string;
};

export const MAX_RATING = 5;

export const EMPTY_LOG: PlayLog = {
  rating: null,
  hours: null,
  platform: null,
  startedOn: null,
  finishedOn: null,
  note: "",
};

export type LibraryEntry = Game & { status: Status; addedAt: number; log?: PlayLog };

export type EntryChange = { status?: Status; log?: PlayLog };

const BROAD_GENRES = ["action", "indie", "casual"];

export const pickGenre = (genres: Tag[]): Tag | undefined =>
  genres.find(({ slug }) => !BROAD_GENRES.includes(slug)) ?? genres[0];
