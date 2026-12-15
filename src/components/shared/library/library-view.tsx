'use client';

import { useInView } from "motion/react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ShelfSkeletons, SpineLoader } from "@/components/shared/library/loading";
import { useLibrary } from "@/components/shared/library/library-provider";
import { Pagination } from "@/components/shared/library/pagination";
import { Select } from "@/components/shared/library/select";
import { COVER_BOX, ONE_ROW, ShelfItem, ShelfRows } from "@/components/shared/library/shelf";
import {
  PAGE_SIZE,
  STATUSES,
  type Game,
  type GamePage,
  type LibraryDefaults,
  type LibraryEntry,
  type Sort,
  type Status,
  type Tag,
} from "@/lib/games";
import { BUTTON } from "@/lib/site";

const FIELD =
  "h-12 rounded-full bg-mist/[0.07] px-5 text-[16px] text-mist ring-1 ring-mist/15 placeholder:text-mist/50 focus:outline-2 focus:outline-lilac";

async function getJson<T>(url: string, signal: AbortSignal): Promise<T> {
  const response = await fetch(url, { signal });
  const data = await response.json().catch(() => null);
  if (!response.ok) throw new Error(data?.error ?? "Something went wrong. Try again.");
  return data;
}

function Pill({ active, onClick, children }: { active: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`rounded-full px-5 py-2.5 text-[15px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lilac ${active ? "bg-cobalt text-white" : "bg-mist/[0.07] text-mist/80 hover:bg-mist/15"}`}
    >
      {children}
    </button>
  );
}

const FILTER_WIDTH = "min-w-[9rem] flex-1 sm:w-52 sm:flex-none";
const SORT_OPTIONS: { value: Sort; label: string }[] = [
  { value: "newest", label: "Newest" },
  { value: "popular", label: "Most popular" },
  { value: "rated", label: "Best reviewed" },
];
const LIBRARY_SORTS: Record<string, (a: LibraryEntry, b: LibraryEntry) => number> = {
  "Recently added": (a, b) => b.addedAt - a.addedAt,
  "Best rated": (a, b) => (b.rating ?? 0) - (a.rating ?? 0),
  Newest: (a, b) => (b.released ?? "").localeCompare(a.released ?? ""),
  "Name A to Z": (a, b) => a.title.localeCompare(b.title),
};
const LIBRARY_SORT_OPTIONS = Object.keys(LIBRARY_SORTS).map((name) => ({ value: name, label: name }));
const STATUS_OPTIONS = STATUSES.map((status) => ({ value: status, label: status }));

function Cover({ game }: { game: Game }) {
  const known = game.cover !== undefined;
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { once: true, margin: "200px" });
  const [src, setSrc] = useState<string | null>(known ? (game.cover ?? game.image) : null);
  const [loaded, setLoaded] = useState(known && !src);

  useEffect(() => {
    if (known || !visible) return;
    const controller = new AbortController();
    getJson<{ url: string | null }>(
      `/api/covers/${game.id}?${new URLSearchParams({ name: game.title.slice(0, 300) })}`,
      controller.signal,
    )
      .then(({ url }) => {
        setSrc(url ?? game.image);
        if (!url && !game.image) setLoaded(true);
      })
      .catch(() => {
        if (controller.signal.aborted) return;
        setSrc(game.image);
        if (!game.image) setLoaded(true);
      });
    return () => controller.abort();
  }, [known, visible, game.id, game.title, game.image]);

  return (
    <div ref={ref} className={`${COVER_BOX} ${loaded ? "bg-indigo" : "skeleton"}`}>
      {loaded && !src && (
        <span className="absolute inset-0 grid place-items-center p-4 text-center text-[17px] font-bold leading-[1.2] text-mist/85">
          {game.title}
        </span>
      )}
      {src && (
        <Image
          src={src}
          alt=""
          fill
          sizes="(min-width: 1280px) 220px, (min-width: 1024px) 24vw, (min-width: 640px) 32vw, 46vw"
          onLoad={() => setLoaded(true)}
          onError={() => {
            if (src !== game.image) setSrc(game.image);
            else setSrc(null);
            if (src === game.image || !game.image) setLoaded(true);
          }}
          className={`object-cover transition-opacity duration-500 ${known || loaded ? "opacity-100" : "opacity-0"}`}
        />
      )}
    </div>
  );
}

function ShelfGame({ game, className, children }: { game: Game; className?: string; children: ReactNode }) {
  return (
    <ShelfItem cover={<Cover game={game} />} className={className}>
      <h3 className="text-[16px] font-bold leading-[1.25]">{game.title}</h3>
      <p className="mt-1.5 line-clamp-2 text-[14px] leading-[1.5] text-mist/65">
        {[game.released?.slice(0, 4), game.platforms.map((platform) => platform.name).join(", ")]
          .filter(Boolean)
          .join(", ")}
      </p>
      <div className="mt-auto pt-4">{children}</div>
    </ShelfItem>
  );
}

function OwnedGame({ entry, className }: { entry: LibraryEntry; className?: string }) {
  const { setStatus, remove } = useLibrary();
  return (
    <ShelfGame game={entry} className={className}>
      <Select
        label={`Status for ${entry.title}`}
        value={entry.status}
        options={STATUS_OPTIONS}
        onChange={(value) => setStatus(entry.id, value as Status)}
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

function FoundGame({ game, owned, className }: { game: Game; owned: boolean; className?: string }) {
  const { add } = useLibrary();
  return (
    <ShelfGame game={game} className={className}>
      <button
        type="button"
        disabled={owned}
        onClick={() => add(game)}
        className="h-11 w-full rounded-full bg-mist text-[15px] font-semibold text-void transition-colors hover:bg-lilac disabled:bg-mist/10 disabled:text-mist/60"
      >
        {owned ? "In your library" : "Add to library"}
      </button>
    </ShelfGame>
  );
}

const BROAD_GENRES = ["action", "indie", "casual"];

function favoriteGenre(entries: LibraryEntry[]) {
  const counts = new Map<string, { genre: Tag; count: number }>();
  for (const { status, genres } of entries) {
    if (status === "Dropped") continue;
    for (const genre of genres) {
      counts.set(genre.slug, { genre, count: (counts.get(genre.slug)?.count ?? 0) + 1 });
    }
  }
  const ranked = [...counts.values()].sort((a, b) => b.count - a.count).map(({ genre }) => genre);
  return ranked.find(({ slug }) => !BROAD_GENRES.includes(slug)) ?? ranked[0];
}

function Recommended({ defaults }: { defaults: LibraryDefaults | null }) {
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

type InitialQuery = { search?: string; platform?: string; genre?: string; sort?: string };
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

export function Library({ initial = {}, defaults }: { initial?: InitialQuery; defaults: LibraryDefaults | null }) {
  const [finding, setFinding] = useState(true);

  return (
    <>
      <div className="mt-10 flex gap-2">
        <Pill active={finding} onClick={() => setFinding(true)}>
          Find games
        </Pill>
        <Pill active={!finding} onClick={() => setFinding(false)}>
          My games
        </Pill>
      </div>
      {finding ? (
        <FindGames initial={initial} defaults={defaults} />
      ) : (
        <MyGames
          defaults={defaults}
          findGames={
            <button type="button" onClick={() => setFinding(true)} className={BUTTON.primary}>
              Find games
            </button>
          }
        />
      )}
    </>
  );
}

export function LibraryView({ defaults }: { defaults: LibraryDefaults | null }) {
  const params = useSearchParams();
  return <Library initial={Object.fromEntries(params)} defaults={defaults} />;
}
