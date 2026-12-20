'use client';

import { useRef, useState, type ReactNode } from "react";
import { FILTER_WIDTH, STATUS_OPTIONS } from "@/components/shared/library/filters";
import { useLibrary } from "@/components/shared/library/library-provider";
import { Pagination } from "@/components/shared/library/pagination";
import { Pill } from "@/components/shared/library/pill";
import { Recommended } from "@/components/shared/library/recommended";
import { Select } from "@/components/shared/library/select";
import { ONE_ROW, ShelfRows } from "@/components/shared/library/shelf";
import { ShelfGame } from "@/components/shared/library/shelf-game";
import { PAGE_SIZE, STATUSES, type LibraryDefaults, type LibraryEntry, type Status } from "@/lib/games";

const LIBRARY_SORTS: Record<string, (a: LibraryEntry, b: LibraryEntry) => number> = {
  "Recently added": (a, b) => b.addedAt - a.addedAt,
  "Best rated": (a, b) => (b.log?.rating ?? 0) - (a.log?.rating ?? 0) || (b.rating ?? 0) - (a.rating ?? 0),
  Newest: (a, b) => (b.released ?? "").localeCompare(a.released ?? ""),
  "Name A to Z": (a, b) => a.title.localeCompare(b.title),
};
const LIBRARY_SORT_OPTIONS = Object.keys(LIBRARY_SORTS).map((name) => ({ value: name, label: name }));
function OwnedGame({ entry, className }: { entry: LibraryEntry; className?: string }) {
  const { update, remove } = useLibrary();
  return (
    <ShelfGame game={entry} className={className}>
      <Select
        label={`Status for ${entry.title}`}
        value={entry.status}
        options={STATUS_OPTIONS}
        onChange={(value) => update(entry.id, { status: value as Status })}
      />
      <button
        type="button"
        aria-label={`Remove ${entry.title}`}
        onClick={() => remove(entry.id)}
        className="mt-1.5 h-11 w-full rounded-full px-4 text-[15px] font-semibold text-mist/70 transition-colors hover:bg-mist/10 hover:text-mist"
      >
        Remove
      </button>
    </ShelfGame>
  );
}

export function MyGames({
  defaults,
  initialStatus = "",
  findGames,
}: {
  defaults: LibraryDefaults | null;
  initialStatus?: Status | "";
  findGames: ReactNode;
}) {
  const { entries } = useLibrary();
  const [status, setStatusFilter] = useState<Status | "">(initialStatus);
  const [platform, setPlatform] = useState("");
  const [sort, setSort] = useState("Recently added");
  const [page, setPage] = useState(1);
  const topRef = useRef<HTMLDivElement>(null);

  if (entries.length === 0) {
    return (
      <div className="mt-8 rounded-[28px] bg-mist/[0.05] px-6 py-16 text-center">
        <h2 className="text-[24px] font-bold">Your library is empty</h2>
        <p className="mt-3 text-[16px] text-mist/70">Search for a game you own and add it here.</p>
        <div className="mt-7 flex justify-center">{findGames}</div>
      </div>
    );
  }

  const platforms = [...new Set(entries.flatMap((entry) => entry.platforms.map(({ name }) => name)))].sort();
  const visible = entries
    .filter(
      (entry) =>
        (!status || entry.status === status) && (!platform || entry.platforms.some(({ name }) => name === platform)),
    )
    .sort(LIBRARY_SORTS[sort]);
  const totalPages = Math.max(1, Math.ceil(visible.length / PAGE_SIZE));
  const current = Math.min(page, totalPages);
  const start = Math.max(0, Math.min((current - 1) * PAGE_SIZE, visible.length - PAGE_SIZE));

  const shelves = STATUSES.map((option) => ({
    option,
    games: visible.filter((entry) => entry.status === option),
  })).filter(({ games }) => games.length > 0);

  const filterStatus = (value: Status | "") => {
    setStatusFilter(value);
    setPage(1);
  };

  return (
    <>
      <div ref={topRef} className="mt-8 flex scroll-mt-28 flex-wrap items-center gap-2">
        <Pill active={!status} onClick={() => filterStatus("")}>
          All {entries.length}
        </Pill>
        {STATUSES.map((option) => (
          <Pill key={option} active={status === option} onClick={() => filterStatus(option)}>
            {option} {entries.filter((entry) => entry.status === option).length}
          </Pill>
        ))}
        <Select
          label="Filter by platform"
          value={platform}
          options={[{ value: "", label: "All platforms" }, ...platforms.map((name) => ({ value: name, label: name }))]}
          onChange={(value) => {
            setPlatform(value);
            setPage(1);
          }}
          className={FILTER_WIDTH}
        />
        <Select
          label="Sort by"
          value={sort}
          options={LIBRARY_SORT_OPTIONS}
          onChange={(value) => {
            setSort(value);
            setPage(1);
          }}
          className={FILTER_WIDTH}
        />
      </div>
      {visible.length === 0 && <p className="mt-10 text-[16px] text-mist/70">No games match these filters.</p>}
      {status ? (
        <>
          <ShelfRows>
            {visible.slice(start, start + PAGE_SIZE).map((entry) => (
              <OwnedGame key={entry.id} entry={entry} />
            ))}
          </ShelfRows>
          <Pagination
            page={current}
            totalPages={totalPages}
            onChange={(next) => {
              setPage(next);
              topRef.current?.scrollIntoView();
            }}
          />
        </>
      ) : (
        <div className="mt-14 space-y-20">
          {shelves.map(({ option, games }) => (
            <section key={option} aria-label={option}>
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="text-[21px] font-bold tracking-[-0.01em] md:text-[24px]">{option}</h2>
                <button
                  type="button"
                  onClick={() => {
                    filterStatus(option);
                    topRef.current?.scrollIntoView();
                  }}
                  className="text-[15px] font-semibold text-mist/75 transition-colors hover:text-lilac"
                >
                  Full shelf
                </button>
              </div>
              <ShelfRows>
                {games.slice(0, ONE_ROW.length).map((entry, index) => (
                  <OwnedGame key={entry.id} entry={entry} className={ONE_ROW[index]} />
                ))}
              </ShelfRows>
            </section>
          ))}
        </div>
      )}
      {!status && !platform && <Recommended defaults={defaults} />}
    </>
  );
}
