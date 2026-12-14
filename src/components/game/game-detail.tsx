import Link from "next/link";
import { notFound } from "next/navigation";
import { GameCover } from "@/components/cover/game-cover";
import { CoverReveal, FadeUp } from "@/components/game/cover-reveal";
import { RatingStars } from "@/components/game/rating-stars";
import { ShelfRail } from "@/components/game/shelf-rail";
import { ENTRIES, findEntry } from "@/lib/mock/entries";
import { formatDate, STATUS_META } from "@/lib/shelf";

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid grid-cols-[6.5rem_1fr] gap-3 text-[12.5px]">
      <dt className="font-semibold">{label}</dt>
      <dd className="text-muted">{value}</dd>
    </div>
  );
}

export async function GameDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const entry = findEntry(slug);
  if (!entry) notFound();

  const { game } = entry;
  const status = STATUS_META[entry.status];
  const sameShelf = ENTRIES.filter((item) => item.status === entry.status);
  const rail = sameShelf.length > 1 ? sameShelf : ENTRIES;

  return (
    <main className="mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-[minmax(0,1fr)] bg-card lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)_9.5rem]">
      <section className="flex flex-col items-center justify-center gap-8 px-8 py-14 lg:sticky lg:top-14 lg:h-[calc(100vh-3.5rem)]">
        <div className="relative flex w-full max-w-[360px] items-center justify-center">
          <div className="absolute aspect-square w-[118%] rounded-full bg-paper" />
          <CoverReveal>
            <GameCover
              game={game}
              sizes="300px"
              className="w-[230px] shadow-[18px_28px_40px_-14px_rgb(0_0_0/0.4),4px_6px_10px_-4px_rgb(0_0_0/0.2)] md:w-[270px]"
            />
          </CoverReveal>
        </div>
        <Link href="/shelf" className="relative text-[9.5px] font-bold uppercase tracking-[0.2em] transition-opacity hover:opacity-60">
          Back to shelf
        </Link>
      </section>

      <article className="px-6 pb-20 pt-4 md:px-12 lg:py-20 lg:pl-4 lg:pr-16">
        <FadeUp>
          <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em]">
            <span className="size-1.5 rounded-full" style={{ background: status.color }} />
            {status.label}
          </p>
          <h1 className="mt-4 max-w-[16ch] font-serif text-4xl font-semibold leading-[1.05] tracking-tight md:text-[2.75rem]">
            {game.title}
          </h1>
          <p className="mt-2 text-[12px]">
            by <span className="font-bold uppercase tracking-[0.08em]">{game.developer}</span>
          </p>
        </FadeUp>

        <FadeUp delay={0.08}>
          <p className="mt-8 max-w-[46ch] font-serif text-[18px] italic leading-snug text-ink/85">{game.tagline}</p>
          <p className="mt-5 max-w-[60ch] font-serif text-[14.5px] leading-[1.7] text-ink/80">{game.summary}</p>
        </FadeUp>

        <FadeUp delay={0.14}>
          <div className="mt-10 h-px w-full max-w-md bg-line" />
          <dl className="mt-8 grid max-w-xl gap-x-10 gap-y-3 xl:grid-cols-2">
            <Meta label="Developer" value={game.developer} />
            <Meta label="Released" value={formatDate(game.releaseDate)} />
            <Meta label="Genres" value={game.genres.join(", ")} />
            <Meta label="Platforms" value={game.platforms.join(", ")} />
          </dl>
        </FadeUp>

        <FadeUp delay={0.2}>
          <section className="mt-14 max-w-xl rounded-[3px] border border-line bg-paper/60 p-6 md:p-7">
            <h2 className="text-[10px] font-semibold uppercase tracking-[0.22em] text-muted">Your log</h2>
            <dl className="mt-5 grid grid-cols-2 gap-x-8 gap-y-5 sm:grid-cols-3">
              <div>
                <dt className="text-[10.5px] text-muted">Rating</dt>
                <dd className="mt-1.5">
                  {entry.rating ? (
                    <span className="flex items-center gap-2">
                      <RatingStars value={entry.rating} />
                      <span className="font-mono text-[11px] text-muted">{entry.rating}</span>
                    </span>
                  ) : (
                    <span className="text-[13px]">Unrated</span>
                  )}
                </dd>
              </div>
              <div>
                <dt className="text-[10.5px] text-muted">Hours</dt>
                <dd className="mt-1 font-serif text-[20px] tabular-nums">{entry.hours ?? "—"}</dd>
              </div>
              <div>
                <dt className="text-[10.5px] text-muted">Played on</dt>
                <dd className="mt-1 text-[13px]">{entry.platform ?? "—"}</dd>
              </div>
              <div>
                <dt className="text-[10.5px] text-muted">Started</dt>
                <dd className="mt-1 text-[13px]">{formatDate(entry.startedAt)}</dd>
              </div>
              <div>
                <dt className="text-[10.5px] text-muted">Finished</dt>
                <dd className="mt-1 text-[13px]">{formatDate(entry.finishedAt)}</dd>
              </div>
            </dl>
          </section>
        </FadeUp>

        {entry.review && (
          <FadeUp delay={0.26}>
            <figure className="mt-10 max-w-xl">
              <figcaption className="flex items-center gap-3">
                <span className="flex size-9 items-center justify-center rounded-full bg-ink font-serif text-[14px] text-paper">
                  Y
                </span>
                <span>
                  <span className="block text-[12px] font-semibold">Reviewed by</span>
                  <span className="block text-[12px] text-muted">You</span>
                </span>
              </figcaption>
              <blockquote className="mt-4 font-serif text-[15px] leading-relaxed">“{entry.review}”</blockquote>
            </figure>
          </FadeUp>
        )}
      </article>

      <ShelfRail entries={rail} currentSlug={game.slug} />
    </main>
  );
}
