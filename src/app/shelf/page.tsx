import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { ShelfBoard } from "@/components/shelf/shelf-board";
import { ENTRIES } from "@/lib/mock/entries";
import { shelfStats } from "@/lib/shelf";

export const metadata: Metadata = { title: "Your shelf" };

export default function ShelfPage() {
  const stats = shelfStats(ENTRIES);

  return (
    <>
      <SiteHeader label="Your Shelf" />
      <main className="mx-auto w-full max-w-[1440px] flex-1 px-5 pb-24 pt-12 md:px-10 md:pt-16">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-8">
          <div>
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.22em] text-muted">The shelf of</p>
            <h1 className="mt-2 font-serif text-5xl font-semibold leading-[1.02] tracking-tight md:text-6xl">
              Every game,
              <br />
              <span className="italic font-normal">standing in a row.</span>
            </h1>
          </div>
          <dl className="grid grid-cols-3 gap-8 md:gap-12">
            {[
              { label: "Games", value: stats.games },
              { label: "Hours", value: stats.hours.toLocaleString("en-US") },
              { label: "Completed", value: stats.completed },
            ].map((item) => (
              <div key={item.label}>
                <dt className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">{item.label}</dt>
                <dd className="mt-1 font-serif text-3xl tabular-nums">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <ShelfBoard entries={ENTRIES} />
      </main>
    </>
  );
}
