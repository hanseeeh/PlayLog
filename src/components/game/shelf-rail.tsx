import Link from "next/link";
import { GameCover } from "@/components/cover/game-cover";
import type { Entry } from "@/lib/types";

export function ShelfRail({ entries, currentSlug }: { entries: Entry[]; currentSlug: string }) {
  return (
    <aside className="relative border-t border-line lg:border-l lg:border-t-0">
      <div className="flex gap-1 overflow-x-auto lg:h-[calc(100vh-3.5rem)] lg:flex-col lg:overflow-y-auto lg:overflow-x-hidden lg:pr-10">
        {entries.map((entry) => {
          const active = entry.game.slug === currentSlug;
          return (
            <Link
              key={entry.id}
              href={`/game/${entry.game.slug}`}
              aria-current={active ? "page" : undefined}
              className={`relative flex w-28 shrink-0 flex-col items-center gap-3 px-5 py-6 transition-colors lg:w-auto ${
                active ? "bg-line/60" : "hover:bg-line/30"
              }`}
            >
              {active && <span className="absolute inset-x-0 top-0 h-[3px] bg-signal lg:inset-y-0 lg:left-0 lg:right-auto lg:h-auto lg:w-[3px]" />}
              <GameCover game={entry.game} sizes="80px" className="w-16 shadow-[0_10px_16px_-8px_rgb(0_0_0/0.45)]" />
              <span className="line-clamp-2 text-center text-[9px] font-bold uppercase leading-tight tracking-[0.08em]">
                {entry.game.spineTitle ?? entry.game.title}
              </span>
            </Link>
          );
        })}
      </div>
      <Link
        href="/shelf"
        className="vertical-text absolute right-3 top-1/2 hidden -translate-y-1/2 text-[9.5px] font-bold uppercase tracking-[0.22em] transition-opacity hover:opacity-60 lg:block"
      >
        Back to shelf
      </Link>
    </aside>
  );
}
