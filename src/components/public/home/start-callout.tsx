import Image from "next/image";
import Link from "next/link";
import { Suspense, type ReactNode } from "react";
import { Reveal } from "@/components/public/home/previews";
import { COVER_BOX } from "@/components/shared/library/shelf";
import type { Game } from "@/lib/games";
import { loadWithRetry, searchGames, withCovers } from "@/server/catalog";

const SHOWN_GAMES = 5;
const CANDIDATES = [7, 17] as const;
const PLACEHOLDERS = ["bg-lilac", "bg-void", "bg-cobalt", "bg-mist", "bg-lilac"];

const SHAPES = [
  "drift-a -left-28 -bottom-40 h-[380px] w-[380px] rounded-full border-2 border-mist/20",
  "drift-b left-[34%] -top-24 h-[220px] w-[220px] rounded-full bg-lilac/25",
  "drift-a left-[46%] -bottom-12 h-[210px] w-[52px] rotate-[18deg] rounded-[8px] bg-lilac/35",
  "drift-b left-[41%] -bottom-16 h-[170px] w-[34px] rotate-[18deg] rounded-[6px] bg-void/35",
  "drift-b -right-24 -top-32 h-[360px] w-[360px] rounded-full border-2 border-lilac/30",
];

async function loadGames() {
  const { games } = await searchGames({ genre: "role-playing-games-rpg", sort: "recommended", page: 1 });
  const covered = await withCovers(games.slice(...CANDIDATES));
  return covered.filter(({ cover }) => cover).slice(0, SHOWN_GAMES);
}

function Tier({ children }: { children: ReactNode }) {
  return (
    <div>
      <div className="grid grid-cols-3 items-end gap-3 pr-7 sm:gap-5 md:pr-14">{children}</div>
      <div className="h-3 rounded-l-[3px] bg-lilac shadow-[0_18px_26px_-8px_rgb(0_0_0/0.65)]" />
    </div>
  );
}

function CalloutShelf({ games = [] }: { games?: Game[] }) {
  const boxes = PLACEHOLDERS.map((color, index) => {
    const cover = games[index]?.cover;
    return (
      <span key={color + index} className={`${COVER_BOX} ${color}`}>
        {cover && (
          <Image
            src={cover}
            alt=""
            fill
            sizes="(min-width: 1024px) 170px, (min-width: 640px) 28vw, 28vw"
            className="object-cover"
          />
        )}
      </span>
    );
  });

  return (
    <div className="flex flex-col justify-center gap-8 pb-10 pl-7 md:pb-14 md:pl-14 lg:py-12 lg:pl-0">
      <Tier>{boxes.slice(0, 3)}</Tier>
      <Tier>
        {boxes.slice(3)}
        <Link
          href="/login?new"
          className="group grid aspect-[2/3] place-items-center rounded-t-[6px] border-2 border-b-0 border-dashed border-mist/80 bg-void/30 p-2 text-center transition-colors hover:bg-void/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mist"
        >
          <span className="text-[14px] font-semibold leading-[1.3] sm:text-[15px]">
            <span
              aria-hidden="true"
              className="relative mx-auto mb-3 block h-10 w-10 rounded-full bg-mist transition-transform duration-300 group-hover:scale-110"
            >
              <span className="absolute left-1/2 top-1/2 h-[3px] w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cobalt" />
              <span className="absolute left-1/2 top-1/2 h-4 w-[3px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cobalt" />
            </span>
            Your first game
          </span>
        </Link>
      </Tier>
    </div>
  );
}

async function FilledShelf() {
  return <CalloutShelf games={(await loadWithRetry(loadGames)) ?? []} />;
}

export function StartCallout() {
  return (
    <section aria-labelledby="start-title" className="relative">
      <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-24">
        <Reveal>
          <div className="relative isolate grid overflow-hidden rounded-[28px] bg-[linear-gradient(105deg,var(--color-cobalt)_35%,var(--color-indigo)_85%)] lg:grid-cols-[1.3fr_1fr] lg:items-center">
            {SHAPES.map((shape) => (
              <span key={shape} aria-hidden="true" className={`pointer-events-none absolute -z-10 ${shape}`} />
            ))}
            <div className="p-7 md:p-14 lg:py-20">
              <h2
                id="start-title"
                className="wordmark max-w-[15ch] text-balance text-[clamp(1.85rem,4.2vw,3.5rem)] uppercase leading-[0.95] tracking-[-0.035em]"
              >
                What was the last game you finished?
              </h2>
              <p className="mt-6 max-w-[46ch] text-[17px] leading-[1.65] text-mist/90">
                Log it while you still remember how it felt. Start using PlayLog today, and your rating, your hours, and
                your own words will still be there years from now.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link
                  href="/login?new"
                  className="rounded-full border-2 border-transparent bg-mist px-7 py-3 text-[15px] font-semibold text-void transition-colors hover:bg-void hover:text-mist focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mist"
                >
                  Start using PlayLog
                </Link>
                <Link
                  href="/library"
                  className="rounded-full border-2 border-mist/80 px-7 py-3 text-[15px] font-semibold transition-colors hover:bg-mist/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mist"
                >
                  Browse games first
                </Link>
              </div>
              <p className="mt-6 text-[15px] text-mist/90">Free to use, and only you can see your shelf.</p>
            </div>

            <Suspense fallback={<CalloutShelf />}>
              <FilledShelf />
            </Suspense>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
