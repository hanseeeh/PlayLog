import Link from "next/link";
import { HeroShelf } from "@/components/landing/hero-shelf";
import { LandingNav } from "@/components/landing/landing-nav";
import { SpineBuilder } from "@/components/landing/spine-builder";
import { ENTRIES } from "@/lib/mock/entries";
import type { Entry } from "@/lib/types";

const REPO_URL = "https://github.com/hanseeeh/PlayLog";

function pick(slugs: string[]) {
  return slugs
    .map((slug) => ENTRIES.find((entry) => entry.game.slug === slug))
    .filter((entry): entry is Entry => entry !== undefined);
}

const SHELF = pick([
  "inside",
  "hades",
  "celeste",
  "elden-ring",
  "disco-elysium",
  "balatro",
  "outer-wilds",
  "return-of-the-obra-dinn",
  "hollow-knight",
  "persona-5-royal",
  "stardew-valley",
  "baldurs-gate-3",
  "cyberpunk-2077",
  "tunic",
  "death-stranding",
  "sekiro-shadows-die-twice",
  "pentiment",
  "animal-well",
  "silent-hill-2",
  "undertale",
  "portal-2",
  "journey",
]);

const BUILDER = pick(["hades", "elden-ring", "celeste", "stardew-valley"]);

export default function HomePage() {
  return (
    <div className="flex-1 bg-void font-body text-mist">
      <LandingNav />

      <main>
        <section className="mx-auto grid max-w-[1280px] gap-8 px-5 pb-14 pt-10 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] md:items-end md:gap-16 md:px-10 md:pb-20 md:pt-20">
          <h1 className="font-pixel text-[clamp(2.75rem,7.4vw,6.75rem)] leading-[0.92] tracking-[-0.03em]">
            Every game you&apos;ve played, on one shelf.
          </h1>
          <div className="max-w-[40ch] md:pb-2">
            <p className="text-[17px] leading-[1.6] text-mist/75">
              Log what you play and PlayLog stands each game up as a spine. Taller when you loved it, thicker the longer
              it kept you.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link
                href="/login"
                className="rounded-[3px] bg-cyan px-5 py-3 font-pixel text-[16px] text-void transition-colors hover:bg-mist focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan"
              >
                Start your shelf
              </Link>
              <Link
                href="/shelf"
                className="text-[15px] text-mist underline decoration-mist/40 underline-offset-[6px] transition-colors hover:decoration-cyan"
              >
                Browse an example shelf
              </Link>
            </div>
          </div>
        </section>

        <HeroShelf entries={SHELF} />

        <section id="about" className="scroll-mt-6 bg-daisy">
          <div className="mx-auto max-w-[1280px] px-5 pb-24 pt-20 md:px-10 md:pb-32 md:pt-28">
            <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-16">
              <h2 className="font-pixel text-[clamp(2.25rem,4.6vw,4rem)] leading-[0.95] tracking-[-0.02em]">
                A shelf instead of a grid of covers.
              </h2>
              <div className="max-w-[52ch] space-y-4 text-[16.5px] leading-[1.65] text-mist/85">
                <p>
                  Most trackers show your games as rows of identical thumbnails. PlayLog keeps them the way a reader
                  keeps books, so the ones that mattered stand out without you sorting a thing.
                </p>
                <p>Every spine is drawn from your own log: the rating, the hours, the platform. Try it below.</p>
              </div>
            </div>

            <div className="mt-16 border-t border-mist/20 pt-14 md:mt-24">
              <SpineBuilder games={BUILDER} />
            </div>
          </div>
        </section>

        <section id="support" className="scroll-mt-6">
          <div className="mx-auto grid max-w-[1280px] gap-8 px-5 py-24 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] md:items-end md:gap-16 md:px-10 md:py-32">
            <h2 className="font-pixel text-[clamp(2.25rem,4.6vw,4rem)] leading-[0.95] tracking-[-0.02em]">
              Built by one person, free to use.
            </h2>
            <div className="max-w-[40ch]">
              <p className="text-[16.5px] leading-[1.65] text-mist/75">
                If PlayLog earns a spot in your bookmarks, a star on GitHub helps other people find it. Found something
                broken? Tell me and I&apos;ll fix it.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                <a
                  href={REPO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-[3px] bg-mist px-5 py-3 font-pixel text-[16px] text-void transition-colors hover:bg-cyan focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan"
                >
                  Star on GitHub
                </a>
                <a
                  href={`${REPO_URL}/issues/new`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[15px] text-mist underline decoration-mist/40 underline-offset-[6px] transition-colors hover:decoration-cyan"
                >
                  Report a bug
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="overflow-hidden border-t border-mist/10">
        <div className="mx-auto flex max-w-[1280px] flex-wrap justify-between gap-3 px-5 pt-8 text-[13px] text-mist/55 md:px-10">
          <span>Game artwork from Steam. PlayLog is not affiliated with Valve.</span>
          <span>© 2026 PlayLog</span>
        </div>
        <p
          aria-hidden="true"
          className="mx-auto -mb-[0.24em] mt-6 max-w-[1280px] select-none px-3 font-pixel text-[clamp(5rem,24vw,20rem)] leading-none tracking-[-0.05em] text-daisy md:px-8"
        >
          playlog
        </p>
      </footer>
    </div>
  );
}
