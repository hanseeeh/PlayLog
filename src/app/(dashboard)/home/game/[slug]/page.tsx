import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { BackButton } from "@/components/dashboard/game/back-button";
import { Description } from "@/components/dashboard/game/description";
import { GameLog } from "@/components/dashboard/game/log-form";
import { SimilarGames } from "@/components/dashboard/game/similar-games";
import { Cover } from "@/components/shared/library/cover";
import { SpineLoader } from "@/components/shared/library/loading";
import { pickGenre, type Game } from "@/lib/games";
import { getGame, loadWithRetry, searchGames } from "@/server/catalog";

type Props = PageProps<"/home/game/[slug]">;

const RELEASE_DATE = new Intl.DateTimeFormat("en", { month: "long", year: "numeric", timeZone: "UTC" });

const loadGame = (slug: string) => loadWithRetry(async () => ({ game: await getGame(slug) }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const found = await loadGame((await params).slug);
  return { title: found?.game?.title ?? "Game" };
}

async function Similar({ game }: { game: Game }) {
  const genre = pickGenre(game.genres);
  const found = await loadWithRetry(() => searchGames({ genre: genre?.slug, sort: "recommended", page: 1 }));
  if (!found) return null;
  return (
    <SimilarGames
      title={genre ? `More ${genre.name} games to try` : "Popular games to try"}
      games={found.games.filter(({ id }) => id !== game.id)}
    />
  );
}

async function GameContent({ params }: Pick<Props, "params">) {
  const found = await loadGame((await params).slug);
  if (!found) {
    return (
      <p role="alert" className="text-[18px]">
        This game could not be loaded. Refresh the page to try again.
      </p>
    );
  }
  const { game } = found;
  if (!game) notFound();

  const names = (items: { name: string }[]) => items.map(({ name }) => name).join(", ");
  const description = game.description.replace(/^#+\s*/gm, "").trim();
  const facts = [
    { label: "Released", value: game.released && RELEASE_DATE.format(new Date(game.released)) },
    { label: "Genres", value: names(game.genres) },
    { label: "Platforms", value: names(game.platforms) },
    { label: "Publisher", value: game.publishers.join(", ") },
  ].filter(({ value }) => value);

  return (
    <article>
      <div className="grid items-start gap-12 lg:grid-cols-[0.85fr_1fr] lg:gap-20">
        <div className="relative isolate flex justify-center py-6 lg:py-10">
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 -z-10 aspect-square w-[min(88vw,520px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo/70 lg:w-[min(42vw,540px)]"
          />
          <div className="w-[min(58vw,330px)] drop-shadow-[0_40px_40px_rgb(0_0_0/0.55)] lg:w-[min(26vw,350px)]">
            <Cover game={game} sizes="(min-width: 1024px) 350px, 58vw" />
          </div>
        </div>

        <div className="min-w-0 lg:py-10">
          <h1 className="wordmark text-balance break-words text-[clamp(1.9rem,3.6vw,3.4rem)] uppercase leading-[0.98] tracking-[-0.03em]">
            {game.title}
          </h1>
          {game.developers.length > 0 && (
            <p className="mt-4 text-[17px] text-mist/70">
              by <span className="font-semibold text-mist">{game.developers.join(", ")}</span>
            </p>
          )}
          {description && (
            <div className="mt-8">
              <Description text={description} />
            </div>
          )}
          {facts.length > 0 && (
            <dl className="mt-10 grid gap-x-10 gap-y-5 border-t border-mist/15 pt-8 sm:grid-cols-2">
              {facts.map(({ label, value }) => (
                <div key={label} className="grid grid-cols-[6.5rem_1fr] gap-3 text-[16px] leading-[1.5]">
                  <dt className="font-semibold">{label}</dt>
                  <dd className="text-mist/70">{value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </div>

      <div className="mt-16 md:mt-20">
        <GameLog game={game} />
      </div>
      <Suspense>
        <Similar key={game.id} game={game} />
      </Suspense>
    </article>
  );
}

export default function GamePage({ params }: Props) {
  return (
    <>
      <BackButton />
      <Suspense
        fallback={
          <p role="status" className="flex items-center gap-3 text-[16px] text-mist/70">
            <SpineLoader />
            Opening this game…
          </p>
        }
      >
        <GameContent params={params} />
      </Suspense>
    </>
  );
}
