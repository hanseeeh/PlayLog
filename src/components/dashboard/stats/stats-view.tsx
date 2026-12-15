'use client';

import Link from "next/link";
import { useLibrary } from "@/components/shared/library/library-provider";
import { MAX_RATING, type LibraryEntry } from "@/lib/games";
import { BUTTON } from "@/lib/site";
import { libraryStats, type YearPile } from "@/lib/stats";

const PILE_HEIGHT = 260;
const BOOK_HEIGHT = 34;
const BOOK_GAP = 2;
const TITLE_HEIGHT = 22;
const HEADING = "text-[24px] font-bold tracking-[-0.01em] md:text-[28px]";
const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mist";

const formatNumber = (value: number) => value.toLocaleString("en", { maximumFractionDigits: 1 });
const formatHours = (hours: number) => `${formatNumber(hours)} ${hours === 1 ? "hour" : "hours"}`;
const gameHref = ({ slug }: LibraryEntry) => `/home/game/${slug}`;

function FinishedByYear({ years }: { years: YearPile[] }) {
  const tallest = Math.max(...years.map(({ games }) => games.length));
  const height = Math.max(2, Math.min(BOOK_HEIGHT, PILE_HEIGHT / tallest - BOOK_GAP));
  return (
    <ul className="mt-8 flex gap-8 overflow-x-auto pb-2 pt-1 [scrollbar-width:thin]">
      {years.map(({ year, games }) => (
        <li key={year} className="flex w-44 shrink-0 flex-col justify-end">
          <p className="mb-3 text-[20px] font-bold">
            {games.length} <span className="sr-only">finished in {year}</span>
          </p>
          <ul className="flex flex-col-reverse" style={{ gap: BOOK_GAP }}>
            {games.map((entry) => (
              <li key={entry.id}>
                <Link
                  href={gameHref(entry)}
                  title={entry.title}
                  aria-label={entry.title}
                  style={{ height }}
                  className={`flex items-center rounded-[4px] bg-lilac px-3 text-void transition-colors hover:bg-mist focus-visible:relative ${FOCUS}`}
                >
                  {height >= TITLE_HEIGHT && (
                    <span className="truncate text-[14px] font-bold leading-none">{entry.title}</span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
          <div aria-hidden="true" className="mt-0.5 h-3 rounded-[3px] bg-mist/25" />
          <p aria-hidden="true" className="mt-3 text-[16px] font-semibold text-mist/75">
            {year}
          </p>
        </li>
      ))}
    </ul>
  );
}

function MostPlayed({ games }: { games: LibraryEntry[] }) {
  const longest = games[0].log?.hours ?? 1;
  return (
    <ol className="mt-8 space-y-5">
      {games.map((entry) => {
        const hours = entry.log?.hours ?? 0;
        return (
          <li key={entry.id}>
            <Link href={gameHref(entry)} className={`group block rounded-[4px] ${FOCUS}`}>
              <span className="flex items-baseline justify-between gap-4 text-[16px]">
                <span className="min-w-0 truncate font-semibold transition-colors group-hover:text-lilac">
                  {entry.title}
                </span>
                <span className="shrink-0 text-mist/75">{formatHours(hours)}</span>
              </span>
              <span
                aria-hidden="true"
                style={{ width: `${(hours / longest) * 100}%` }}
                className="mt-2 block h-4 min-w-1 rounded-r-[4px] bg-lilac transition-colors group-hover:bg-mist"
              />
            </Link>
          </li>
        );
      })}
    </ol>
  );
}

export function StatsView() {
  const { entries } = useLibrary();
  const { hours, completed, undated, averageRating, years, mostPlayed } = libraryStats(entries);

  if (entries.length === 0) {
    return (
      <div className="mt-8 rounded-[28px] bg-mist/[0.05] px-6 py-16 text-center">
        <h2 className="text-[24px] font-bold">Nothing to count yet</h2>
        <p className="mt-3 text-[16px] text-mist/70">Add a game, then log your hours and finish date.</p>
        <Link href="/home" className={`${BUTTON.primary} mt-7 inline-block`}>
          Find games
        </Link>
      </div>
    );
  }

  return (
    <>
      <p className="mt-10 max-w-[30ch] text-balance text-[clamp(1.6rem,3.2vw,2.6rem)] font-bold leading-[1.2] tracking-[-0.02em]">
        You have played for {formatHours(hours)} and completed {formatNumber(completed)} of{" "}
        {formatNumber(entries.length)} {entries.length === 1 ? "game" : "games"}.
      </p>
      {averageRating !== null && (
        <p className="mt-4 text-[17px] text-mist/75">
          Your average rating is {averageRating.toFixed(1)} out of {MAX_RATING}.
        </p>
      )}

      <section aria-labelledby="finished" className="mt-20">
        <h2 id="finished" className={HEADING}>
          Finished each year
        </h2>
        {years.length > 0 ? (
          <FinishedByYear years={years} />
        ) : (
          <p className="mt-4 max-w-[60ch] text-[16px] leading-[1.6] text-mist/75">
            Set a game to Completed and add its finish date to start your first pile.
          </p>
        )}
        {undated.length > 0 && (
          <p className="mt-6 max-w-[70ch] text-[16px] leading-[1.6] text-mist/75">
            {undated.length === 1 ? "1 completed game has" : `${undated.length} completed games have`} no finish date,
            so {undated.length === 1 ? "it is" : "they are"} not shown here. Start with{" "}
            <Link
              href={gameHref(undated[0])}
              className="font-semibold text-lilac underline underline-offset-4 hover:text-mist"
            >
              {undated[0].title}
            </Link>
            .
          </p>
        )}
      </section>

      <section aria-labelledby="most-played" className="mt-20 max-w-[820px]">
        <h2 id="most-played" className={HEADING}>
          Most played
        </h2>
        {mostPlayed.length > 0 ? (
          <MostPlayed games={mostPlayed} />
        ) : (
          <p className="mt-4 text-[16px] text-mist/75">Log your hours on a game to see it here.</p>
        )}
      </section>
    </>
  );
}
