import type { Entry, EntryStatus, Platform } from "@/lib/types";
import { GAMES } from "./games";

type EntrySeed = {
  slug: string;
  status: EntryStatus;
  rating?: number;
  hours?: number;
  platform?: Platform;
  startedAt?: string;
  finishedAt?: string;
  review?: string;
};

const SEEDS: EntrySeed[] = [
  {
    slug: "elden-ring",
    status: "completed",
    rating: 5,
    hours: 142,
    platform: "PS5",
    startedAt: "2022-03-01",
    finishedAt: "2022-06-18",
    review: "Spent three evenings on one boss and would do it again. The open world never stopped surprising me.",
  },
  {
    slug: "hades",
    status: "completed",
    rating: 4.5,
    hours: 64,
    platform: "Switch",
    startedAt: "2021-01-04",
    finishedAt: "2021-03-02",
    review: "The best kind of loop. Every death felt like progress because the story kept moving.",
  },
  {
    slug: "outer-wilds",
    status: "completed",
    rating: 5,
    hours: 22,
    platform: "PC",
    startedAt: "2023-07-10",
    finishedAt: "2023-07-29",
    review: "Go in blind. I will never get to play this for the first time again and I think about that a lot.",
  },
  {
    slug: "disco-elysium",
    status: "completed",
    rating: 5,
    hours: 38,
    platform: "PC",
    startedAt: "2021-09-12",
    finishedAt: "2021-10-20",
    review: "Lost an argument with my own necktie. Best writing I have read in a game.",
  },
  {
    slug: "celeste",
    status: "completed",
    rating: 4.5,
    hours: 18,
    platform: "Switch",
    startedAt: "2020-04-02",
    finishedAt: "2020-04-21",
  },
  {
    slug: "hollow-knight",
    status: "completed",
    rating: 4.5,
    hours: 47,
    platform: "Switch",
    startedAt: "2020-08-01",
    finishedAt: "2020-10-11",
  },
  {
    slug: "the-legend-of-zelda-tears-of-the-kingdom",
    status: "playing",
    hours: 61,
    platform: "Switch",
    startedAt: "2024-11-02",
  },
  {
    slug: "baldurs-gate-3",
    status: "playing",
    hours: 88,
    platform: "PC",
    startedAt: "2024-09-15",
  },
  {
    slug: "balatro",
    status: "playing",
    rating: 4.5,
    hours: 55,
    platform: "PC",
    startedAt: "2024-03-08",
    review: "Uninstalled it twice. Reinstalled it twice.",
  },
  {
    slug: "persona-5-royal",
    status: "dropped",
    rating: 3,
    hours: 34,
    platform: "PS5",
    startedAt: "2023-01-10",
    review: "Loved the style, ran out of patience somewhere in the fourth palace.",
  },
  {
    slug: "death-stranding",
    status: "dropped",
    rating: 3.5,
    hours: 20,
    platform: "PS5",
    startedAt: "2022-11-20",
  },
  {
    slug: "tunic",
    status: "dropped",
    rating: 3,
    hours: 9,
    platform: "Switch",
    startedAt: "2023-04-14",
  },
  {
    slug: "stardew-valley",
    status: "completed",
    rating: 4,
    hours: 120,
    platform: "Switch",
    startedAt: "2019-12-20",
    finishedAt: "2020-05-30",
  },
  {
    slug: "inside",
    status: "completed",
    rating: 4,
    hours: 4,
    platform: "PC",
    startedAt: "2019-06-08",
    finishedAt: "2019-06-08",
  },
  {
    slug: "return-of-the-obra-dinn",
    status: "completed",
    rating: 5,
    hours: 11,
    platform: "PC",
    startedAt: "2022-08-03",
    finishedAt: "2022-08-12",
    review: "Filled a notebook with theories. Every correct name felt earned.",
  },
  {
    slug: "cyberpunk-2077",
    status: "completed",
    rating: 4,
    hours: 76,
    platform: "PC",
    startedAt: "2023-10-01",
    finishedAt: "2023-12-14",
  },
  {
    slug: "astro-bot",
    status: "completed",
    rating: 5,
    hours: 15,
    platform: "PS5",
    startedAt: "2024-09-10",
    finishedAt: "2024-09-28",
    review: "Grinned through the whole thing.",
  },
  { slug: "sekiro-shadows-die-twice", status: "backlog", platform: "PS4" },
  { slug: "hollow-knight-silksong", status: "backlog", platform: "Switch" },
  { slug: "pentiment", status: "backlog", platform: "PC" },
  { slug: "final-fantasy-vii-rebirth", status: "backlog", platform: "PS5" },
  { slug: "metaphor-refantazio", status: "wishlist" },
  { slug: "animal-well", status: "wishlist" },
  { slug: "silent-hill-2", status: "wishlist" },
];

export const ENTRIES: Entry[] = SEEDS.map((seed) => {
  const game = GAMES.find((g) => g.slug === seed.slug);
  if (!game) throw new Error(`Unknown game ${seed.slug}`);
  return {
    id: `entry-${game.id}`,
    game,
    status: seed.status,
    rating: seed.rating ?? null,
    hours: seed.hours ?? null,
    platform: seed.platform ?? null,
    startedAt: seed.startedAt ?? null,
    finishedAt: seed.finishedAt ?? null,
    review: seed.review ?? null,
  };
});

export function findEntry(slug: string) {
  return ENTRIES.find((entry) => entry.game.slug === slug) ?? null;
}
