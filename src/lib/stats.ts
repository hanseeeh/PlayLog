import type { LibraryEntry } from "@/lib/games";

export type YearPile = { year: string; games: LibraryEntry[] };

const hoursOf = (entry: LibraryEntry) => entry.log?.hours ?? 0;

export function libraryStats(entries: LibraryEntry[]) {
  const completed = entries.filter(({ status }) => status === "Completed");
  const rated = entries.flatMap(({ log }) => (log?.rating ? [log.rating] : []));
  const piles = new Map<string, LibraryEntry[]>();
  for (const entry of completed) {
    const year = entry.log?.finishedOn?.slice(0, 4);
    if (year) piles.set(year, [...(piles.get(year) ?? []), entry]);
  }
  const years: YearPile[] = [...piles]
    .map(([year, games]) => ({
      year,
      games: games.sort((a, b) => a.log!.finishedOn!.localeCompare(b.log!.finishedOn!)),
    }))
    .sort((a, b) => b.year.localeCompare(a.year));

  return {
    hours: entries.reduce((total, entry) => total + hoursOf(entry), 0),
    completed: completed.length,
    undated: completed.filter(({ log }) => !log?.finishedOn),
    averageRating: rated.length ? rated.reduce((total, rating) => total + rating, 0) / rated.length : null,
    years,
    mostPlayed: entries
      .filter((entry) => hoursOf(entry) > 0)
      .sort((a, b) => hoursOf(b) - hoursOf(a))
      .slice(0, 8),
  };
}
