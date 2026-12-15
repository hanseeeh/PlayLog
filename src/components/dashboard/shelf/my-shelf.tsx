'use client';

import Link from "next/link";
import { useState } from "react";
import { Spine, SPINE_COLORS } from "@/components/dashboard/shelf/spine";
import { useLibrary } from "@/components/shared/library/library-provider";
import { STATUSES, type LibraryEntry } from "@/lib/games";

const GROUPS = ["Status", "Year", "Platform"] as const;
type Group = (typeof GROUPS)[number];

const MISSING: Record<Group, string> = { Status: "", Year: "No date yet", Platform: "No platform yet" };

function labelOf(entry: LibraryEntry, group: Group) {
  if (group === "Status") return entry.status;
  if (group === "Year") return (entry.log?.finishedOn ?? entry.log?.startedOn)?.slice(0, 4) ?? MISSING.Year;
  const only = entry.platforms.length === 1 ? entry.platforms[0].name : null;
  return entry.log?.platform ?? only ?? MISSING.Platform;
}

function groupEntries(entries: LibraryEntry[], group: Group) {
  const groups = new Map<string, LibraryEntry[]>();
  for (const entry of entries) {
    const label = labelOf(entry, group);
    groups.set(label, [...(groups.get(label) ?? []), entry]);
  }
  const order: string[] = [...STATUSES];
  return [...groups].sort(([a], [b]) => {
    if (group === "Status") return order.indexOf(a) - order.indexOf(b);
    if (a === MISSING[group] || b === MISSING[group]) return a === MISSING[group] ? 1 : -1;
    return group === "Year" ? b.localeCompare(a) : a.localeCompare(b);
  });
}

export function MyShelf() {
  const { entries } = useLibrary();
  const [group, setGroup] = useState<Group>("Status");

  if (entries.length === 0) {
    return (
      <section aria-label="Your shelf">
        <p className="flex h-44 items-center text-[18px] text-mist/75">
          Your shelf is empty. Add a game below to fill it.
        </p>
        <div aria-hidden="true" className="h-3 rounded-[3px] bg-lilac" />
      </section>
    );
  }

  return (
    <section aria-labelledby="my-shelf">
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
        <h2 id="my-shelf" className="text-[24px] font-bold tracking-[-0.01em] md:text-[28px]">
          Your shelf
        </h2>
        <div role="group" aria-label="Group your shelf by" className="flex rounded-full bg-mist/[0.07] p-1">
          {GROUPS.map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={group === option}
              onClick={() => setGroup(option)}
              className={`rounded-full px-4 py-2 text-[15px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-lilac ${group === option ? "bg-lilac text-void" : "text-mist/75 hover:text-mist"}`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-x-10 gap-y-10">
        {groupEntries(entries, group).map(([label, games]) => (
          <div key={`${group}-${label}`} className="fade-in min-w-28 max-w-full">
            <ul
              aria-label={`${label}, ${games.length} ${games.length === 1 ? "game" : "games"}`}
              className="flex h-56 items-end gap-1 overflow-x-auto overflow-y-hidden pt-4 [scrollbar-width:none] md:h-72"
            >
              {games.map((entry) => (
                <li key={entry.id} className="h-full shrink-0">
                  <Link
                    href={`/home/game/${entry.slug}`}
                    title={entry.title}
                    className="flex h-full items-end transition-transform duration-200 hover:-translate-y-2 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-mist"
                  >
                    <Spine title={entry.title} status={entry.status} log={entry.log} />
                  </Link>
                </li>
              ))}
            </ul>
            <div aria-hidden="true" className="h-3 rounded-[3px] bg-lilac shadow-[0_20px_30px_-8px_rgb(0_0_0/0.8)]" />
            <p className="mt-4 flex items-center gap-2.5 text-[15px] font-semibold">
              {group === "Status" && (
                <span aria-hidden="true" className={`h-4 w-2.5 rounded-[2px] ${SPINE_COLORS[games[0].status]}`} />
              )}
              {group === "Status" ? (
                <Link href={`/home/library?status=${label}`} className="transition-colors hover:text-lilac">
                  {label}
                </Link>
              ) : (
                label
              )}
              <span className="text-mist/65">{games.length}</span>
            </p>
          </div>
        ))}
      </div>
      <p className="mt-6 text-[15px] text-mist/65">
        Rate a game to make its spine taller. Log your hours to make it wider.
      </p>
    </section>
  );
}
