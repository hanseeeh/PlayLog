import Link from "next/link";
import { LandingNav } from "@/components/landing/landing-nav";
import { LandingShelf, ShelfSpine } from "@/components/landing/landing-shelf";
import { NightSky } from "@/components/landing/night-sky";
import { ENTRIES } from "@/lib/mock/entries";

const REPO_URL = "https://github.com/hanseeeh/PlayLog";

const SHOWCASE = [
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
]
  .map((slug) => ENTRIES.find((entry) => entry.game.slug === slug))
  .filter((entry) => entry !== undefined);

const ANATOMY = ["inside", "hades", "elden-ring"]
  .map((slug) => ENTRIES.find((entry) => entry.game.slug === slug))
  .filter((entry) => entry !== undefined);

const FEATURES = [
  {
    number: "01",
    title: "Log every game",
    body: "Search any game, put it on your shelf, and keep the details that matter to you: status, rating, hours, platform, dates, and a few honest words.",
  },
  {
    number: "02",
    title: "A shelf that tells a story",
    body: "Every game stands as a spine. Its height is your rating and its thickness is the time you spent with it, so a glance at the shelf says what mattered.",
  },
  {
    number: "03",
    title: "Pull one out",
    body: "Click a spine and the game slides off the shelf into its own page, with the cover, the facts, and your own record of how it went.",
  },
];

const ANATOMY_NOTES = [
  { label: "Height", body: "Your rating. Five stars reach the top of the shelf." },
  { label: "Thickness", body: "Hours played. A weekend game is slim, a lost summer is wide." },
  { label: "Cap", body: "The platform you played it on, coloured like the real case." },
];

export default function HomePage() {
  return (
    <div className="relative isolate flex-1 overflow-hidden bg-night text-cream">
      <div className="pointer-events-none fixed inset-0 -z-10">
        <NightSky />
      </div>

      <LandingNav />

      <main>
        <section className="mx-auto flex max-w-[1280px] flex-col px-5 pb-0 pt-14 md:px-10 md:pt-24">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-star">A game journal</p>
          <h1 className="mt-5 max-w-[15ch] font-serif text-[2.75rem] font-semibold leading-[1.02] tracking-tight md:text-7xl">
            Every game you play, <span className="font-normal italic text-wood-light">on one shelf.</span>
          </h1>
          <p className="mt-6 max-w-[46ch] text-[16px] leading-relaxed text-cream/70 md:text-[17px]">
            PlayLog keeps a record of the games you have played and turns it into a bookshelf you can browse, sort, and
            share.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/login"
              className="wood rounded-full px-7 py-3 text-[14px] font-semibold text-cream shadow-[inset_0_1px_0_rgb(255_255_255/0.3),0_10px_24px_-8px_rgb(0_0_0/0.7)] transition-transform hover:-translate-y-0.5"
            >
              Start your shelf
            </Link>
            <Link
              href="/shelf"
              className="rounded-full border border-cream/30 px-7 py-3 text-[14px] font-semibold text-cream transition-colors hover:border-cream/70"
            >
              See an example
            </Link>
          </div>

          <Link href="/shelf" aria-label="Open the example shelf" className="mt-16 block md:mt-20">
            <LandingShelf entries={SHOWCASE} height="clamp(170px, 26vw, 280px)" />
          </Link>
        </section>

        <section id="about" className="mx-auto max-w-[1280px] scroll-mt-10 px-5 pt-28 md:px-10 md:pt-36">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-star">About</p>
              <h2 className="mt-4 font-serif text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
                What is PlayLog?
              </h2>
              <p className="mt-6 max-w-[48ch] text-[16px] leading-relaxed text-cream/70">
                Most game trackers give you a grid of covers. PlayLog gives you a shelf. It is a personal journal for
                the games you finish, the ones you are still playing, and the ones you quietly gave up on, arranged the
                way a reader keeps books.
              </p>
            </div>
            <ol className="grid gap-4">
              {FEATURES.map((feature) => (
                <li
                  key={feature.number}
                  className="grid grid-cols-[3.25rem_1fr] gap-5 rounded-[6px] border border-cream/10 bg-night-soft/70 p-6 backdrop-blur-sm"
                >
                  <span className="wood flex h-12 w-12 items-center justify-center rounded-[4px] font-mono text-[13px] font-semibold text-cream shadow-[inset_0_1px_0_rgb(255_255_255/0.3)]">
                    {feature.number}
                  </span>
                  <div>
                    <h3 className="font-serif text-[21px] font-semibold">{feature.title}</h3>
                    <p className="mt-2 text-[14.5px] leading-relaxed text-cream/65">{feature.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="mx-auto max-w-[1280px] px-5 pt-28 md:px-10 md:pt-36">
          <div className="grid items-end gap-14 rounded-[8px] border border-cream/10 bg-night-soft/60 p-8 backdrop-blur-sm md:p-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-star">Reading a shelf</p>
              <h2 className="mt-4 max-w-[18ch] font-serif text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
                Each spine is built from how you played.
              </h2>
              <dl className="mt-9 grid gap-6">
                {ANATOMY_NOTES.map((note) => (
                  <div key={note.label} className="grid grid-cols-[6.5rem_1fr] gap-4 border-t border-cream/10 pt-5">
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.2em] text-wood-light">
                      {note.label}
                    </dt>
                    <dd className="text-[14.5px] leading-relaxed text-cream/70">{note.body}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="mx-auto w-full max-w-[360px]" style={{ ["--shelf-h" as string]: "320px" }}>
              <div className="flex items-end justify-center gap-5">
                {ANATOMY.map((entry) => (
                  <div key={entry.id} className="flex flex-col items-center gap-3">
                    <ShelfSpine entry={entry} />
                  </div>
                ))}
              </div>
              <div className="wood-plank h-4 rounded-[2px]" />
              <div className="mt-4 grid grid-cols-3 text-center font-mono text-[10.5px] text-cream/55">
                {ANATOMY.map((entry) => (
                  <span key={entry.id}>
                    {entry.rating}★ · {entry.hours}h
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="support" className="mx-auto max-w-[1280px] scroll-mt-10 px-5 py-28 md:px-10 md:py-36">
          <div className="wood relative overflow-hidden rounded-[8px] px-8 py-14 text-center shadow-[inset_0_1px_0_rgb(255_255_255/0.25),0_30px_60px_-30px_rgb(0_0_0/0.8)] md:px-16 md:py-20">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-cream/75">Support us</p>
            <h2 className="mx-auto mt-4 max-w-[20ch] font-serif text-3xl font-semibold leading-tight tracking-tight md:text-5xl">
              Help keep the shelf free.
            </h2>
            <p className="mx-auto mt-5 max-w-[52ch] text-[15.5px] leading-relaxed text-cream/85">
              PlayLog is an independent project built and run by one developer. A star, a bug report, or a word to a
              friend who plays too many games goes a long way.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <a
                href={REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-night px-7 py-3 text-[14px] font-semibold text-cream transition-transform hover:-translate-y-0.5"
              >
                Star on GitHub
              </a>
              <a
                href={`${REPO_URL}/issues`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-cream/50 px-7 py-3 text-[14px] font-semibold text-cream transition-colors hover:border-cream"
              >
                Report an issue
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="wood-plank">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-4 px-5 py-6 text-[12px] text-cream/85 md:px-10">
          <span className="font-semibold">playlog</span>
          <span>Game artwork from Steam. PlayLog is not affiliated with Valve.</span>
        </div>
      </footer>
    </div>
  );
}
