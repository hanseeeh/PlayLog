import Image from "next/image";
import Link from "next/link";
import { Suspense, type ReactNode } from "react";
import { Reveal } from "@/components/public/home/previews";
import { COVER_BOX, Plank } from "@/components/shared/library/shelf";
import type { Game } from "@/lib/games";
import { loadWithRetry, searchGames, withCovers } from "@/server/catalog";

const SHELVES = [
  { title: "Popular games", href: "/library?sort=popular", query: {} },
  { title: "On Nintendo", href: "/library?platform=7&sort=popular", query: { platform: 7 } },
  { title: "Indie", href: "/library?genre=indie&sort=popular", query: { genre: "indie" } },
];

const GAMES_PER_SHELF = 6;
const VISIBILITY = ["", "", "", "hidden sm:block", "hidden lg:block", "hidden lg:block"];

async function loadShelves() {
  const pages = await Promise.all(SHELVES.map(({ query }) => searchGames({ ...query, page: 1 })));
  const used = new Set<number>();
  const shelves = pages.map(({ games }) => {
    const picked = games.filter((game) => game.image && !used.has(game.id)).slice(0, GAMES_PER_SHELF);
    picked.forEach((game) => used.add(game.id));
    return picked;
  });
  return Promise.all(shelves.map(withCovers));
}

function GameBox({ game }: { game: Game }) {
  return (
    <Link
      href={`/library?search=${encodeURIComponent(game.title)}`}
      className="group block rounded-[6px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lilac"
    >
      {!game.cover && (
        <span className="mb-2 line-clamp-2 block text-[13px] font-semibold leading-[1.25] text-mist/80">
          {game.title}
        </span>
      )}
      <span className={`${COVER_BOX} bg-indigo`}>
        <Image
          src={game.cover ?? game.image ?? ""}
          alt={game.cover ? game.title : ""}
          fill
          sizes="(min-width: 1024px) 190px, (min-width: 640px) 22vw, 30vw"
          className="object-cover"
        />
      </span>
    </Link>
  );
}

function Shelf({ title, href, children }: { title: string; href: string; children?: ReactNode }) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="text-[21px] font-bold tracking-[-0.01em] md:text-[24px]">{title}</h3>
        <Link href={href} className="text-[15px] font-semibold text-mist/75 transition-colors hover:text-lilac">
          Full shelf
        </Link>
      </div>
      <ul className="mt-7 grid min-h-[130px] grid-cols-3 items-end gap-x-5 px-[3%] sm:grid-cols-4 sm:gap-x-9 lg:grid-cols-6 lg:gap-x-12">
        {children}
      </ul>
      <Plank tapered />
    </div>
  );
}

async function FilledShelves() {
  const shelves = await loadWithRetry(loadShelves);
  if (!shelves) {
    return <p className="text-[17px] text-mist/75">The shelves could not load right now. Try again in a moment.</p>;
  }
  return SHELVES.map((shelf, shelfIndex) => (
    <Reveal key={shelf.title}>
      <Shelf title={shelf.title} href={shelf.href}>
        {shelves[shelfIndex].map((game, index) => (
          <li key={game.id} className={VISIBILITY[index]}>
            <GameBox game={game} />
          </li>
        ))}
      </Shelf>
    </Reveal>
  ));
}

export function LibraryShowcase() {
  return (
    <section id="library" className="relative scroll-mt-10">
      <div className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-28">
        <h2 className="wordmark max-w-[16ch] text-[clamp(1.85rem,4.2vw,3.5rem)] uppercase leading-[0.92] tracking-[-0.04em]">
          Find your next game.
        </h2>
        <p className="mt-6 max-w-[48ch] text-[17px] leading-[1.65] text-mist/75">
          Browse games from PC, PlayStation, Xbox, Nintendo, and more, then add the ones you own to your library.
        </p>
        <div className="mt-14 space-y-16 md:mt-20 md:space-y-20">
          <Suspense
            fallback={SHELVES.map((shelf) => (
              <Shelf key={shelf.title} title={shelf.title} href={shelf.href}>
                {VISIBILITY.map((visibility, index) => (
                  <li key={index} aria-hidden="true" className={visibility}>
                    <div className="skeleton aspect-[2/3] rounded-[6px]" />
                  </li>
                ))}
              </Shelf>
            ))}
          >
            <FilledShelves />
          </Suspense>
        </div>
        <p className="mt-14 text-[14px] text-mist/60">
          Game data and images from{" "}
          <a
            href="https://rawg.io"
            target="_blank"
            rel="noopener"
            className="font-semibold text-mist underline underline-offset-4 hover:text-lilac"
          >
            RAWG
          </a>
        </p>
      </div>
    </section>
  );
}
