'use client';

import { useEffect, useRef, useState } from "react";
import { FIELD, FILTER_WIDTH, SORT_OPTIONS } from "@/components/shared/library/filters";
import { useLibrary } from "@/components/shared/library/library-provider";
import { ShelfSkeletons, SpineLoader } from "@/components/shared/library/loading";
import { Pagination } from "@/components/shared/library/pagination";
import { Recommended } from "@/components/shared/library/recommended";
import { Select } from "@/components/shared/library/select";
import { ShelfRows } from "@/components/shared/library/shelf";
import { FoundGame } from "@/components/shared/library/shelf-game";
import { PAGE_SIZE, type GamePage, type LibraryDefaults, type Sort, type Tag } from "@/lib/games";
import { getJson } from "@/lib/get-json";

export type InitialQuery = { search?: string; platform?: string; genre?: string; sort?: string };
type Filters = { search: string; platform: string; genre: string; sort: Sort | null; page: number };
type Result = { url: string; data?: GamePage; error?: string };

const DEFAULT_URL = "/api/games?page=1&sort=newest";

export function FindGames({ initial, defaults }: { initial: InitialQuery; defaults: LibraryDefaults | null }) {
  const { entries } = useLibrary();
  const topRef = useRef<HTMLDivElement>(null);
  const [filters, setFilters] = useState<Filters>({
    search: initial.search ?? "",
    platform: initial.platform ?? "",
    genre: initial.genre ?? "",
    sort: SORT_OPTIONS.find(({ value }) => value === initial.sort)?.value ?? null,
    page: 1,
  });
  const [fetched, setFetched] = useState<Result | null>(null);
  const [options, setOptions] = useState<{ platforms: Tag[]; genres: Tag[] }>({
    platforms: defaults?.platforms ?? [],
    genres: defaults?.genres ?? [],
  });

  const sort = filters.sort ?? (filters.search.trim() ? "popular" : "newest");
  const params = new URLSearchParams({ page: String(filters.page), sort });
  if (filters.search.trim()) params.set("search", filters.search.trim());
  if (filters.platform) params.set("platform", filters.platform);
  if (filters.genre) params.set("genre", filters.genre);
  const url = `/api/games?${params}`;
  const ready = url === DEFAULT_URL && defaults ? defaults.newest : null;
  const result = ready ? { url, data: ready } : fetched;

  useEffect(() => {
    if (defaults) return;
    const controller = new AbortController();
    Promise.all([getJson<Tag[]>("/api/platforms", controller.signal), getJson<Tag[]>("/api/genres", controller.signal)])
      .then(([platforms, genres]) => setOptions({ platforms, genres }))
      .catch(() => {});
    return () => controller.abort();
  }, [defaults]);

  useEffect(() => {
    if (ready) return;
    const controller = new AbortController();
    const timer = setTimeout(() => {
      getJson<GamePage>(url, controller.signal)
        .then((data) => setFetched({ url, data }))
        .catch((error: Error) => {
          if (!controller.signal.aborted) setFetched({ url, error: error.message });
        });
    }, 350);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [url, ready]);

  const update = (change: Partial<typeof filters>) => setFilters((current) => ({ ...current, page: 1, ...change }));
  const loading = result?.url !== url;
  const owned = new Set(entries.map((entry) => entry.id));
  const data = result?.data;

  return (
    <>
      <div ref={topRef} className="mt-8 flex scroll-mt-28 flex-wrap gap-3">
        <input
          type="search"
          aria-label="Search games"
          placeholder="Search games"
          maxLength={100}
          value={filters.search}
          onChange={(event) => update({ search: event.target.value })}
          className={`${FIELD} w-full lg:w-auto lg:flex-1`}
        />
        <Select
          label="Filter by platform"
          value={filters.platform}
          options={[
            { value: "", label: "All platforms" },
            ...options.platforms.map(({ id, name }) => ({ value: String(id), label: name })),
          ]}
          onChange={(platform) => update({ platform })}
          className={FILTER_WIDTH}
        />
        <Select
          label="Filter by genre"
          value={filters.genre}
          options={[
            { value: "", label: "All genres" },
            ...options.genres.map(({ slug, name }) => ({ value: slug, label: name })),
          ]}
          onChange={(genre) => update({ genre })}
          className={FILTER_WIDTH}
        />
        <Select
          label="Sort by"
          value={sort}
          options={SORT_OPTIONS}
          onChange={(sort) => update({ sort: sort as Sort })}
          className={FILTER_WIDTH}
        />
      </div>

      {ready && <Recommended defaults={defaults} />}

      {ready && <h2 className="mt-16 text-[21px] font-bold tracking-[-0.01em] md:text-[24px]">New releases</h2>}
      <p role="status" className={`${ready ? "mt-1.5" : "mt-6"} flex h-6 items-center gap-3 text-[15px] text-mist/65`}>
        {loading && <SpineLoader />}
        {loading ? "Loading games…" : (result.error ?? `${data?.total.toLocaleString("en") ?? 0} games found`)}
      </p>

      {(loading || data) && (
        <>
          <ShelfRows>
            {loading ? (
              <ShelfSkeletons count={PAGE_SIZE} />
            ) : (
              data?.games.map((game) => <FoundGame key={game.id} game={game} owned={owned.has(game.id)} />)
            )}
          </ShelfRows>
          <Pagination
            page={filters.page}
            totalPages={data?.totalPages ?? 0}
            onChange={(page) => {
              update({ page });
              topRef.current?.scrollIntoView();
            }}
          />
        </>
      )}
    </>
  );
}
