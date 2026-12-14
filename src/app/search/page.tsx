import type { Metadata } from "next";
import { GameSearch } from "@/components/search/game-search";
import { SiteHeader } from "@/components/site-header";
import { ENTRIES } from "@/lib/mock/entries";
import { GAMES } from "@/lib/mock/games";

export const metadata: Metadata = { title: "Add a game" };

export default function SearchPage() {
  return (
    <>
      <SiteHeader label="Add a Game" />
      <main className="mx-auto w-full max-w-3xl flex-1 px-5 pb-24 pt-12 md:pt-16">
        <p className="text-[10.5px] font-semibold uppercase tracking-[0.22em] text-muted">Find a game</p>
        <h1 className="mb-10 mt-2 font-serif text-4xl font-semibold tracking-tight md:text-5xl">
          What goes on <span className="font-normal italic">the shelf</span> next?
        </h1>
        <GameSearch catalog={GAMES} shelfSlugs={ENTRIES.map((entry) => entry.game.slug)} />
      </main>
    </>
  );
}
