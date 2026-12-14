import Image from "next/image";
import Link from "next/link";
import { HeroParticles, PageGlow } from "@/components/backgrounds/hero-effects";
import { EntryPreview, LogPreview, Reveal, ShelfPreview, SortPreview } from "@/components/home/previews";
import { BackdropShapes } from "@/components/home/backdrop-shapes";
import { SiteFooter } from "@/components/home/site-footer";
import { SiteNav } from "@/components/nav/site-nav";

const REPO_URL = "https://github.com/hanseeeh/PlayLog";

const STATUS_CHIPS = ["Playing", "Completed", "Backlog", "Dropped", "Wishlist"];

const RATING_SPINES = [
  { height: "h-[55%]", color: "bg-indigo" },
  { height: "h-[68%]", color: "bg-cobalt" },
  { height: "h-[80%]", color: "bg-lilac" },
  { height: "h-full", color: "gradient-3" },
];

const HOUR_SPINES = [
  { width: "w-3", color: "bg-mist" },
  { width: "w-6", color: "bg-lilac" },
  { width: "w-10", color: "bg-cobalt" },
  { width: "w-16", color: "gradient-3" },
];

const FEATURES = [
  {
    title: "Your whole library, on one shelf.",
    body: "Every game you add stands up as a spine. Taller when you loved it, thicker the longer it kept you, so the ones that mattered are the first thing you see.",
    preview: <ShelfPreview />,
  },
  {
    title: "Log a game in seconds.",
    body: "Search, pick a status, give it a rating and the hours you put in. Playing, completed, backlog, dropped, or still on the wishlist.",
    preview: <LogPreview />,
  },
  {
    title: "Every game keeps its story.",
    body: "Pull any spine off the shelf to see when you started, when you finished, and a few honest words for when you look back.",
    preview: <EntryPreview />,
  },
  {
    title: "Sort it your way.",
    body: "Group your shelf by year, status, or platform to see what you played in 2024, what is still waiting, or everything you finished on Switch.",
    preview: <SortPreview />,
  },
];

const GLOWS = [
  "bg-indigo/80 lg:right-[-8%]",
  "bg-cobalt/30 lg:left-[-8%]",
  "bg-lilac/25 lg:right-[-8%]",
  "bg-cobalt/30 lg:left-[-8%]",
];

export default function HomePage() {
  return (
    <main id="top" className="relative flex-1 text-mist">
      <PageGlow />
      <SiteNav />

      <section id="home" className="relative isolate z-10 flex min-h-svh flex-col overflow-hidden">
        <HeroParticles />
        <div className="pointer-events-none flex flex-1 flex-col items-center justify-center px-4 pb-16 pt-28 text-center">
          <h1 className="wordmark gradient-3-text text-[clamp(2.6rem,13vw,12rem)] uppercase leading-[0.8] tracking-[-0.045em]">
            PlayLog
          </h1>
          <p className="mt-8 max-w-[40ch] text-balance text-[18px] leading-[1.5] text-mist/80 md:mt-10 md:text-[21px]">
            Every game you&apos;ve played, standing on one shelf.
          </p>
          <div className="pointer-events-auto mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="#about"
              className="rounded-full border-2 border-mist/80 px-6 py-3 text-[15px] font-semibold transition-colors hover:border-lilac hover:text-lilac"
            >
              See how it works
            </Link>
            <Link
              href="/login"
              className="gradient-3 rounded-full px-7 py-3.5 text-[15px] font-semibold text-mist shadow-[0_12px_30px_-12px_rgb(0_51_255/0.8)] transition-[filter,transform] hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lilac"
            >
              Start your shelf
            </Link>
          </div>
        </div>
      </section>

      <div className="relative isolate z-10 overflow-hidden">
        <BackdropShapes />

        <section id="about" className="relative scroll-mt-24">
          <div className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-36">
            <div>
              <h2 className="wordmark text-[clamp(2.2rem,5.8vw,5.75rem)] uppercase leading-[0.9] tracking-[-0.04em]">
                <span className="block md:whitespace-nowrap">A shelf,</span>
                <span className="block md:whitespace-nowrap">not a spreadsheet.</span>
              </h2>
            </div>

            <div className="mt-14 grid gap-4 md:mt-20 lg:grid-cols-12 lg:grid-rows-[auto_auto]">
              <Reveal className="lg:col-span-7 lg:row-span-2">
                <div className="flex h-full flex-col rounded-[28px] bg-mist/[0.05] p-7 ring-1 ring-mist/10 backdrop-blur-sm md:p-10">
                  <h3 className="text-[26px] font-bold tracking-[-0.01em] md:text-[30px]">A shelf you can read</h3>
                  <p className="mt-3 max-w-[44ch] text-[16px] leading-[1.65] text-mist/70">
                    Every game becomes a spine. You can tell your favourites and your longest runs apart before you read
                    a single title.
                  </p>
                  <div className="mt-10 grid flex-1 grid-cols-2 gap-6 md:gap-10">
                    <div className="flex flex-col">
                      <div className="flex h-44 items-end gap-1.5 md:h-56">
                        {RATING_SPINES.map((spine) => (
                          <span key={spine.height} className={`w-7 rounded-[3px] ${spine.height} ${spine.color}`} />
                        ))}
                      </div>
                      <div className="h-1.5 rounded-[2px] bg-lilac/70" />
                      <p className="mt-4 text-[15px] font-semibold">Rating sets the height</p>
                    </div>
                    <div className="flex flex-col">
                      <div className="flex h-44 items-end gap-1.5 md:h-56">
                        {HOUR_SPINES.map((spine) => (
                          <span key={spine.width} className={`h-[78%] rounded-[3px] ${spine.width} ${spine.color}`} />
                        ))}
                      </div>
                      <div className="h-1.5 rounded-[2px] bg-lilac/70" />
                      <p className="mt-4 text-[15px] font-semibold">Hours set the thickness</p>
                    </div>
                  </div>
                </div>
              </Reveal>

              <Reveal className="lg:col-span-5" delay={0.1}>
                <div className="gradient-3 flex h-full flex-col rounded-[28px] p-7 md:p-9">
                  <h3 className="text-[24px] font-bold tracking-[-0.01em]">Every stage of a game</h3>
                  <p className="mt-3 max-w-[40ch] text-[16px] leading-[1.6] text-mist/85">
                    Move a game between statuses whenever your plans change.
                  </p>
                  <div className="mt-8 flex flex-wrap gap-2 lg:mt-auto lg:pt-8">
                    {STATUS_CHIPS.map((status, index) => (
                      <span
                        key={status}
                        className={`rounded-full px-4 py-2 text-[14px] font-semibold ${index === 1 ? "bg-mist text-void shadow-[0_8px_20px_-8px_rgb(0_0_0/0.6)]" : "bg-mist/15 text-mist ring-1 ring-mist/30"}`}
                      >
                        {status}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>

              <Reveal className="lg:col-span-5" delay={0.2}>
                <div className="flex h-full flex-col rounded-[28px] bg-mist/[0.05] p-7 ring-1 ring-mist/10 backdrop-blur-sm md:p-9">
                  <h3 className="text-[24px] font-bold tracking-[-0.01em]">Private by default</h3>
                  <p className="mt-3 max-w-[40ch] text-[16px] leading-[1.6] text-mist/70">
                    No feeds, no followers, no scores to chase. A record for you, one you can open years from now and
                    still recognise.
                  </p>
                  <div className="mt-8 flex items-center justify-between gap-4 rounded-full bg-void/70 py-2 pl-5 pr-2 lg:mt-auto">
                    <span className="text-[15px] text-mist/75">Shelf visibility</span>
                    <span className="flex items-center gap-3 rounded-full bg-indigo px-4 py-2 text-[14px] font-semibold">
                      <span aria-hidden="true" className="relative h-4 w-7 rounded-full bg-lilac">
                        <span className="absolute right-0.5 top-0.5 h-3 w-3 rounded-full bg-mist" />
                      </span>
                      Only you
                    </span>
                  </div>
                </div>
              </Reveal>

              <Reveal className="lg:col-span-12" delay={0.1}>
                <div className="flex flex-col gap-6 rounded-[28px] bg-lilac p-7 text-void md:flex-row md:items-center md:justify-between md:p-9">
                  <div>
                    <h3 className="text-[24px] font-bold tracking-[-0.01em]">Free and open source</h3>
                    <p className="mt-2 max-w-[56ch] text-[16px] leading-[1.6] text-void/75">
                      PlayLog costs nothing. The code is public, so you can see how it works or suggest what comes next.
                    </p>
                  </div>
                  <a
                    href={REPO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 self-start rounded-full bg-void px-6 py-3 text-[15px] font-semibold text-mist transition-colors hover:bg-indigo md:self-auto"
                  >
                    View on GitHub
                  </a>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section id="features" aria-label="What you can do with PlayLog" className="relative scroll-mt-10">
          {FEATURES.map((feature, index) => (
            <div key={feature.title} className="relative">
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute top-1/2 right-[-30%] -z-10 h-[460px] w-[560px] -translate-y-1/2 rounded-full blur-[130px] ${GLOWS[index % GLOWS.length]}`}
              />
              <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-5 py-20 md:px-10 md:py-28 lg:grid-cols-2 lg:gap-20">
                <div className={index % 2 === 1 ? "lg:order-2" : undefined}>
                  <Reveal>
                    <h2 className="wordmark max-w-[14ch] text-[clamp(1.85rem,4.2vw,3.5rem)] uppercase leading-[0.92] tracking-[-0.04em]">
                      {feature.title}
                    </h2>
                    <p className="mt-6 max-w-[44ch] text-[17px] leading-[1.65] text-mist/75">{feature.body}</p>
                  </Reveal>
                </div>
                <div className="min-w-0">{feature.preview}</div>
              </div>
            </div>
          ))}
        </section>

        <section id="support" className="relative scroll-mt-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[38%] -z-10 h-[420px] w-[820px] max-w-[120vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo/80 blur-[140px]"
          />
          <div
            aria-hidden="true"
            className="spine-skyline pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-44 md:h-56"
          />
          <div className="mx-auto max-w-[1180px] px-5 pb-40 pt-24 text-center md:px-10 md:pb-56 md:pt-36">
            <Image
              src="/logo.png"
              alt=""
              width={96}
              height={96}
              className="mx-auto mb-8 h-16 w-16 drop-shadow-[0_0_28px_rgb(151_125_255/0.6)] md:h-20 md:w-20"
            />
            <h2 className="wordmark text-balance text-[clamp(2rem,5.4vw,4.25rem)] uppercase leading-[0.95] tracking-[-0.04em]">
              <span className="block md:whitespace-nowrap">Built by one person.</span>
              <span className="block md:whitespace-nowrap">Free to use.</span>
            </h2>
            <p className="mx-auto mt-8 max-w-[68ch] text-[17px] leading-[1.65] text-mist/75">
              <span className="md:block">PlayLog is an independent project, free for anyone to use. </span>
              <span className="md:block">
                A star on GitHub helps other people find it, and every bug you report gets fixed.
              </span>
            </p>
            <div className="mt-10 grid grid-cols-2 justify-center gap-3 sm:inline-grid">
              <a
                href={`${REPO_URL}/issues/new`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border-2 border-mist/80 px-7 py-3.5 text-[15px] font-semibold transition-colors hover:border-lilac hover:text-lilac sm:min-w-[184px]"
              >
                Report a bug
              </a>
              <a
                href={REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="gradient-3 rounded-full border-2 border-transparent px-7 py-3.5 text-[15px] font-semibold text-mist shadow-[0_12px_30px_-12px_rgb(0_51_255/0.8)] transition-[filter,transform] hover:-translate-y-0.5 hover:brightness-110 sm:min-w-[184px]"
              >
                Star on GitHub
              </a>
            </div>
          </div>
        </section>

        <SiteFooter />
      </div>
    </main>
  );
}
