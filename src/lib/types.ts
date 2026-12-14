export type Platform = "PC" | "PS5" | "PS4" | "Switch" | "Xbox";

export type EntryStatus = "playing" | "completed" | "backlog" | "dropped" | "wishlist";

export type Palette = {
  base: string;
  accent: string;
};

export type Game = {
  id: number;
  slug: string;
  title: string;
  spineTitle?: string;
  developer: string;
  releaseDate: string;
  platforms: Platform[];
  genres: string[];
  tagline: string;
  summary: string;
  palette: Palette;
  steamAppId: number | null;
  coverUrl: string | null;
};

export type Entry = {
  id: string;
  game: Game;
  status: EntryStatus;
  rating: number | null;
  hours: number | null;
  platform: Platform | null;
  startedAt: string | null;
  finishedAt: string | null;
  review: string | null;
};
