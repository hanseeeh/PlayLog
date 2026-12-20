'use client';

import { useEffect, useState } from "react";
import { useLibrary } from "@/components/shared/library/library-provider";
import { FoundGame } from "@/components/shared/library/shelf-game";
import { ONE_ROW, ShelfRows } from "@/components/shared/library/shelf";
import { pickGenre, type Game, type GamePage, type LibraryDefaults, type LibraryEntry, type Tag } from "@/lib/games";
import { getJson } from "@/lib/get-json";

function favoriteGenre(entries: LibraryEntry[]) {
  const counts = new Map<string, { genre: Tag; count: number }>();
  for (const { status, genres } of entries) {
    if (status === "Dropped") continue;
    for (const genre of genres) {
      counts.set(genre.slug, { genre, count: (counts.get(genre.slug)?.count ?? 0) + 1 });
    }
  }
  const ranked = [...counts.values()].sort((a, b) => b.count - a.count).map(({ genre }) => genre);
  return pickGenre(ranked);
}

export function Recommended({ defaults }: { defaults: LibraryDefaults | null }) {
  const { entries } = useLibrary();
  const favorite = favoriteGenre(entries);
  const slug = favorite?.slug;
  const [fetched, setFetched] = useState<{ slug: string; games: Game[] } | null>(null);

  useEffect(() => {
    if (!slug) return;
    const controller = new AbortController();
    getJson<GamePage>(`/api/games?page=1&sort=recommended&genre=${slug}`, controller.signal)
      .then(({ games }) => setFetched({ slug, games }))
      .catch(() => {});
    return () => controller.abort();
  }, [slug]);

  const owned = new Set(entries.map(({ id }) => id));
  const personal = fetched && fetched.slug === slug ? fetched.games : null;
  const games = (personal ?? defaults?.recommended.games ?? [])
    .filter(({ id }) => !owned.has(id))
    .slice(0, ONE_ROW.length);
  if (games.length === 0) return null;

  return (
    <section aria-label="Recommended for you" className="mt-14">
      <h2 className="text-[21px] font-bold tracking-[-0.01em] md:text-[24px]">Recommended for you</h2>
      <p className="mt-1.5 text-[15px] text-mist/65">
        {personal && favorite
          ? `Well reviewed ${favorite.name} games, based on your library`
          : "Popular games with great reviews"}
      </p>
      <ShelfRows>
        {games.map((game, index) => (
          <FoundGame key={game.id} game={game} owned={false} className={ONE_ROW[index]} />
        ))}
      </ShelfRows>
    </section>
  );
}
