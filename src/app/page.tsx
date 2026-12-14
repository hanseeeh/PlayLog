import Link from "next/link";
import { HeroEffects } from "@/components/backgrounds/hero-effects";
import { SiteNav } from "@/components/nav/site-nav";

export default function HomePage() {
  return (
    <main className="relative isolate flex min-h-svh flex-1 flex-col overflow-hidden bg-void text-mist">
      <HeroEffects />

      <SiteNav />

      <section className="pointer-events-none flex flex-1 flex-col items-center justify-center px-4 pb-16 pt-28 text-center">
        <h1 className="wordmark text-[clamp(2.6rem,13vw,12rem)] uppercase leading-[0.8] tracking-[-0.045em]">
          PlayLog
        </h1>
        <p className="mt-8 max-w-[40ch] text-balance text-[18px] leading-[1.5] text-mist/80 md:mt-10 md:text-[21px]">
          Every game you&apos;ve played, standing on one shelf.
        </p>
        <div className="pointer-events-auto mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="#about"
            className="rounded-full border-2 border-mist/80 px-6 py-3 text-[15px] font-semibold transition-colors hover:border-cyan hover:text-cyan"
          >
            See how it works
          </Link>
          <Link
            href="/login"
            className="rounded-full border-2 border-cyan bg-cyan px-6 py-3 text-[15px] font-semibold text-void transition-colors hover:border-mist hover:bg-mist focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan"
          >
            Start your shelf
          </Link>
        </div>
      </section>
    </main>
  );
}
