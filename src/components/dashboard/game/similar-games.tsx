'use client';

import { useState } from "react";
import { useLibrary } from "@/components/shared/library/library-provider";
import { FoundGame } from "@/components/shared/library/library-view";
import { ONE_ROW, ShelfRows } from "@/components/shared/library/shelf";
import type { Game } from "@/lib/games";

export function SimilarGames({ title, games }: { title: string; games: Game[] }) {
  const { entries } = useLibrary();
  const owned = new Set(entries.map(({ id }) => id));
  const [shown] = useState(() => games.filter(({ id }) => !owned.has(id)).slice(0, ONE_ROW.length));
  if (shown.length === 0) return null;

  return (
    <section aria-labelledby="similar-games" className="mt-20">
      <h2 id="similar-games" className="text-[24px] font-bold tracking-[-0.01em] md:text-[28px]">
        {title}
      </h2>
      <ShelfRows>
        {shown.map((game, index) => (
          <FoundGame key={game.id} game={game} owned={owned.has(game.id)} className={ONE_ROW[index]} />
        ))}
      </ShelfRows>
    </section>
  );
}
