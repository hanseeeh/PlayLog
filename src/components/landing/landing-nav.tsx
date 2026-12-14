import Link from "next/link";

const LINKS = [
  { href: "/", label: "Home", desktopOnly: true },
  { href: "#about", label: "About", desktopOnly: false },
  { href: "#support", label: "Support Us", desktopOnly: false },
];

export function LandingNav() {
  return (
    <header>
      <nav
        className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-5 md:h-20 md:px-10"
        aria-label="Main"
      >
        <Link href="/" className="shrink-0 font-pixel text-[22px] tracking-[-0.02em] text-mist">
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
            className="whitespace-nowrap rounded-[3px] border border-mist/30 px-3.5 py-1.5 text-mist transition-colors hover:border-cyan hover:text-cyan"
          >
            Login
          </Link>
        </div>
      </nav>
    </header>
  );
}
