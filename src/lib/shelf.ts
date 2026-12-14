import type { Entry, EntryStatus } from "@/lib/types";

export type GroupBy = "status" | "year";

export type SortBy = "rating" | "hours" | "title" | "recent";

export type ShelfGroup = {
  key: string;
  label: string;
  entries: Entry[];
};

export const STATUS_ORDER: EntryStatus[] = ["playing", "completed", "backlog", "dropped", "wishlist"];

export const STATUS_META: Record<EntryStatus, { label: string; color: string }> = {
  playing: { label: "Playing", color: "#2f7d6d" },
  completed: { label: "Completed", color: "#151413" },
  backlog: { label: "Backlog", color: "#c9a227" },
  dropped: { label: "Dropped", color: "#d2412f" },
  wishlist: { label: "Wishlist", color: "#6c4bb4" },
};

export function playedYear(entry: Entry) {
  const date = entry.finishedAt ?? entry.startedAt;
  return date ? date.slice(0, 4) : null;
}

export function groupEntries(entries: Entry[], by: GroupBy): ShelfGroup[] {
  if (by === "status") {
    return STATUS_ORDER.map((status) => ({
      key: status,
      label: STATUS_META[status].label,
      entries: entries.filter((entry) => entry.status === status),
    }));
  }

  const years = new Map<string, Entry[]>();
  for (const entry of entries) {
    const year = playedYear(entry) ?? "unplayed";
    years.set(year, [...(years.get(year) ?? []), entry]);
  }

  return [...years.entries()]
    .sort(([a], [b]) => (a === "unplayed" ? 1 : b === "unplayed" ? -1 : Number(b) - Number(a)))
    .map(([key, list]) => ({ key, label: key === "unplayed" ? "Not started" : key, entries: list }));
}

export function sortEntries(entries: Entry[], by: SortBy) {
  const list = [...entries];
  switch (by) {
    case "rating":
      return list.sort((a, b) => (b.rating ?? -1) - (a.rating ?? -1));
    case "hours":
      return list.sort((a, b) => (b.hours ?? -1) - (a.hours ?? -1));
    case "title":
      return list.sort((a, b) => a.game.title.localeCompare(b.game.title));
    case "recent":
      return list.sort((a, b) =>
        (b.finishedAt ?? b.startedAt ?? "").localeCompare(a.finishedAt ?? a.startedAt ?? ""),
      );
  }
}

export function shelfStats(entries: Entry[]) {
  return {
    games: entries.length,
    hours: entries.reduce((sum, entry) => sum + (entry.hours ?? 0), 0),
    completed: entries.filter((entry) => entry.status === "completed").length,
  };
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function formatDate(value: string | null) {
  if (!value) return "—";
  const [year, month, day] = value.split("-").map(Number);
  return `${day} ${MONTHS[month - 1]} ${year}`;
}
