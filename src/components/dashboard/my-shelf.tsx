'use client';

import Link from "next/link";
import { useLibrary } from "@/components/shared/library/library-provider";
import { STATUSES, type Status } from "@/lib/games";

const SPINE: Record<Status, string> = {
  Playing: "gradient-3 text-mist",
  Completed: "bg-lilac text-void",
  Backlog: "bg-cobalt text-mist",
  Dropped: "bg-indigo text-lilac",
  Wishlist: "bg-mist text-indigo",
};
const WIDTHS = ["w-11", "w-14", "w-10", "w-16", "w-12"];
const MAX_SPINES = 30;

export function MyShelf() {
  const { entries } = useLibrary();
  const shelves = STATUSES.map((status) => ({ status, games: entries.filter((entry) => entry.status === status) }));
  const spines = shelves.flatMap(({ games }) => games).slice(0, MAX_SPINES);

  return (
    <section aria-label="Your shelf">
      <div aria-hidden="true" className="flex h-52 items-end gap-1.5 overflow-hidden md:h-72">
        {spines.map((entry) => (
          <span
            key={entry.id}
            style={{ height: `${58 + (entry.rating ?? 2.5) * 8}%` }}
            className={`flex shrink-0 items-center justify-center rounded-t-[4px] py-3 ${WIDTHS[entry.id % WIDTHS.length]} ${SPINE[entry.status]}`}
          >
            <span className="wordmark max-h-full min-h-0 rotate-180 truncate text-[14px] uppercase leading-none tracking-[-0.02em] [writing-mode:vertical-rl] md:text-[16px]">
              {entry.title}
            </span>
          </span>
        ))}
        {spines.length === 0 && (
          <p className="self-center text-[18px] text-mist/75">Your shelf is empty. Add a game below to fill it.</p>
        )}
      </div>
      <div aria-hidden="true" className="h-3 rounded-[3px] bg-lilac shadow-[0_20px_30px_-8px_rgb(0_0_0/0.8)]" />
      {entries.length > 0 && (
        <ul className="mt-6 flex flex-wrap gap-x-7 gap-y-2">
          {shelves
            .filter(({ games }) => games.length > 0)
            .map(({ status, games }) => (
              <li key={status}>
                <Link
                  href={`/home/library?status=${status}`}
                  className="flex items-center gap-2.5 py-1.5 text-[15px] font-semibold transition-colors hover:text-lilac"
                >
                  <span aria-hidden="true" className={`h-4 w-2.5 rounded-[2px] ${SPINE[status]}`} />
                  {status} {games.length}
                </Link>
              </li>
            ))}
        </ul>
      )}
    </section>
  );
}
