import Link from "next/link";
import GlowCursor from "@/components/backgrounds/glow-cursor";
import Particles from "@/components/backgrounds/particles";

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
          <Link href="/" className="shrink-0 font-pixel text-[22px] tracking-[-0.02em]">
            playlog
          </Link>
          <div className="flex items-center gap-4 text-[14px] md:gap-8 md:text-[15px]">
            {LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className={`whitespace-nowrap text-mist/70 transition-colors hover:text-mist ${link.desktopOnly ? "hidden md:inline" : ""}`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/login"
              className="whitespace-nowrap rounded-[3px] border border-mist/30 px-3.5 py-1.5 backdrop-blur-sm transition-colors hover:border-cyan hover:text-cyan"
            >
              Login
            </Link>
          </div>
        </nav>
      </header>

      <section className="pointer-events-none mx-auto flex w-full max-w-[1280px] flex-1 flex-col justify-center px-5 pb-20 md:px-10">
        <h1 className="max-w-[12ch] font-pixel text-[clamp(2.75rem,7.4vw,6.75rem)] leading-[0.92] tracking-[-0.03em]">
          Every game you&apos;ve played, on one shelf.
        </h1>
        <p className="mt-7 max-w-[42ch] text-[17px] leading-[1.6] text-mist/75">
          Log what you play and PlayLog stands each game up as a spine. Taller when you loved it, thicker the longer it
          kept you.
        </p>
        <div className="pointer-events-auto mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Link
            href="/login"
            className="rounded-[3px] bg-cyan px-5 py-3 font-pixel text-[16px] text-void transition-colors hover:bg-mist focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan"
          >
            Start your shelf
          </Link>
          <Link
            href="#about"
            className="text-[15px] underline decoration-mist/40 underline-offset-[6px] transition-colors hover:decoration-cyan"
          >
            See how it works
          </Link>
        </div>
      </section>
    </main>
  );
}
