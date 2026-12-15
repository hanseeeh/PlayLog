export const PAGE_SIZE = 24;
export const MAX_PAGES = 400;

export const SORTS = ["newest", "popular", "rated", "recommended"] as const;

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

export type GameDetail = Game & {
  description: string;
  website: string | null;
  developers: string[];
  publishers: string[];
};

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
