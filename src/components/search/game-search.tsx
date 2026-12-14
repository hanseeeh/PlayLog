"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { GameCover } from "@/components/cover/game-cover";
import { STATUS_META, STATUS_ORDER } from "@/lib/shelf";
import type { EntryStatus, Game, Platform } from "@/lib/types";

type Placement = { status: EntryStatus; platform: Platform };

export function GameSearch({ catalog, shelfSlugs }: { catalog: Game[]; shelfSlugs: string[] }) {
  const [query, setQuery] = useState("");
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const [draft, setDraft] = useState<Placement | null>(null);
  const [placed, setPlaced] = useState<Record<string, Placement>>({});
  const onShelf = useMemo(() => new Set(shelfSlugs), [shelfSlugs]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const sorted = [...catalog].sort((a, b) => Number(onShelf.has(a.slug)) - Number(onShelf.has(b.slug)));
    if (!q) return sorted;
    return sorted.filter(
      (game) =>
        game.title.toLowerCase().includes(q) ||
        game.developer.toLowerCase().includes(q) ||
        game.genres.some((genre) => genre.toLowerCase().includes(q)),
    );
  }, [catalog, query, onShelf]);

  const open = (game: Game) => {
    setOpenSlug(game.slug);
    setDraft({ status: "backlog", platform: game.platforms[0] });
  };

  const place = (game: Game) => {
    if (!draft) return;
    setPlaced((current) => ({ ...current, [game.slug]: draft }));
    setOpenSlug(null);
    setDraft(null);
  };

  return (
    <div>
      <label className="block border-b-2 border-ink pb-3">
        <span className="sr-only">Search games</span>
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search by title, studio, or genre"
          autoFocus
          className="w-full bg-transparent font-serif text-3xl tracking-tight outline-none placeholder:text-muted/60 md:text-4xl"
        />
      </label>
      <p className="mt-3 text-[11px] uppercase tracking-[0.18em] text-muted">
        {results.length} {results.length === 1 ? "result" : "results"}
      </p>

      <ul className="mt-8 divide-y divide-line border-y border-line">
        {results.map((game) => {
          const placement = placed[game.slug];
          const existing = onShelf.has(game.slug);
          const isOpen = openSlug === game.slug;

          return (
            <li key={game.slug} className="py-5">
              <div className="flex items-center gap-5">
                <GameCover game={game} sizes="64px" className="w-14 shrink-0 shadow-[0_8px_14px_-8px_rgb(0_0_0/0.5)]" />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-serif text-[19px] leading-tight">{game.title}</p>
                  <p className="mt-1 text-[12px] text-muted">
                    {game.developer} · {game.releaseDate.slice(0, 4)} · {game.platforms.join(", ")}
                  </p>
                </div>
                {existing ? (
                  <Link
                    href={`/game/${game.slug}`}
                    className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-muted transition-colors hover:text-ink"
                  >
                    On your shelf
                  </Link>
                ) : placement ? (
                  <span className="text-[10.5px] font-semibold uppercase tracking-[0.16em]" style={{ color: STATUS_META[placement.status].color }}>
                    Placed in {STATUS_META[placement.status].label}
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => (isOpen ? setOpenSlug(null) : open(game))}
                    aria-expanded={isOpen}
                    className="rounded-full border border-ink px-4 py-2 text-[10.5px] font-semibold uppercase tracking-[0.16em] transition-colors hover:bg-ink hover:text-paper"
                  >
                    {isOpen ? "Cancel" : "Put on shelf"}
                  </button>
                )}
              </div>

              {isOpen && draft && (
                <div className="mt-5 flex flex-wrap items-end gap-x-8 gap-y-4 rounded-[3px] bg-card p-5 md:ml-[4.75rem]">
                  <fieldset>
                    <legend className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">Shelf</legend>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {STATUS_ORDER.map((status) => (
                        <button
                          key={status}
                          type="button"
                          onClick={() => setDraft({ ...draft, status })}
                          aria-pressed={draft.status === status}
                          className={`rounded-full border px-3 py-1 text-[12px] transition-colors ${
                            draft.status === status ? "border-ink bg-ink text-paper" : "border-line hover:border-ink"
                          }`}
                        >
                          {STATUS_META[status].label}
                        </button>
                      ))}
                    </div>
                  </fieldset>
                  <label className="block">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">Platform</span>
                    <select
                      value={draft.platform}
                      onChange={(event) => setDraft({ ...draft, platform: event.target.value as Platform })}
                      className="mt-2 block rounded-[3px] border border-line bg-paper px-3 py-1.5 text-[13px]"
                    >
                      {game.platforms.map((platform) => (
                        <option key={platform} value={platform}>
                          {platform}
                        </option>
                      ))}
                    </select>
                  </label>
                  <button
                    type="button"
                    onClick={() => place(game)}
                    className="ml-auto rounded-full bg-signal px-5 py-2 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-white transition-opacity hover:opacity-85"
                  >
                    Place it
                  </button>
                </div>
              )}
            </li>
          );
        })}
      </ul>

      {results.length === 0 && (
        <p className="mt-10 font-serif text-[16px] italic text-muted">No games match “{query}”.</p>
      )}
    </div>
  );
}
