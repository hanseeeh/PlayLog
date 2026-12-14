import Link from "next/link";
import GlowCursor from "@/components/backgrounds/glow-cursor";
import Particles from "@/components/backgrounds/particles";
import { HeroProps } from "@/components/hero/hero-props";

const LINKS = [
  { href: "/", label: "Home", desktopOnly: true },
  { href: "#about", label: "About", desktopOnly: false },
  { href: "#support", label: "Support Us", desktopOnly: false },
];

export default function HomePage() {
  return (
    <main className="relative isolate flex min-h-svh flex-1 flex-col overflow-hidden bg-void text-mist">
      <div className="absolute inset-0 -z-10">
        <Particles
          particleCount={340}
          particleSpread={12}
          speed={0.08}
          particleColors={["#e9e8ff", "#a68cff", "#5b36a6", "#00f0ff"]}
          particleBaseSize={170}
          alphaParticles
          glow={0.6}
          twinkle={0.4}
          hoverEffect="repel"
        />
      </div>
      <div className="pointer-events-none absolute inset-0 -z-10">
        <GlowCursor color="#00f0ff" secondaryColor="#00f0ff" intensity={1.4} trailWidth={2.5} linger={1.2} />
      </div>

      <header>
        <nav
          className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-5 md:h-20 md:px-10"
          aria-label="Main"
        >
          <Link href="/" className="wordmark shrink-0 text-[20px] tracking-[-0.02em]">
            playlog
          </Link>
          <div className="flex items-center gap-4 text-[14px] font-semibold md:gap-8 md:text-[15px]">
            {LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className={`whitespace-nowrap text-mist/75 transition-colors hover:text-mist ${link.desktopOnly ? "hidden md:inline" : ""}`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/login"
              className="whitespace-nowrap rounded-full bg-mist px-4 py-2 text-void transition-colors hover:bg-cyan"
            >
              Login
            </Link>
          </div>
        </nav>
      </header>

      <section className="pointer-events-none flex flex-1 flex-col items-center justify-center px-4 pb-16 text-center">
        <h1 className="wordmark relative mt-[0.7em] inline-block text-[clamp(2.6rem,13vw,12rem)] uppercase leading-[0.8] tracking-[-0.045em]">
          PlayLog
          <HeroProps />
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
