import Link from "next/link";

const LINKS = [
  { href: "/", label: "Home", desktopOnly: true },
  { href: "#about", label: "About", desktopOnly: false },
  { href: "#support", label: "Support Us", desktopOnly: false },
];

export function LandingNav() {
  return (
    <header className="relative z-20">
      <nav className="mx-auto flex h-20 max-w-[1280px] items-center justify-between px-5 md:px-10" aria-label="Main">
        <Link href="/" className="flex shrink-0 items-center gap-2 text-mist">
          <span className="flex h-7 items-end gap-[2px]" aria-hidden="true">
            <span className="h-5 w-[5px] bg-daisy-light" />
            <span className="h-7 w-[6px] bg-mist" />
            <span className="h-6 w-[4px] origin-bottom-left rotate-12 bg-cyan" />
          </span>
          <span className="font-pixel text-[19px] font-bold tracking-tight md:text-[22px]">playlog</span>
        </Link>
        <div className="flex items-center gap-3.5 md:gap-9">
          {LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className={`whitespace-nowrap font-pixel text-[13px] text-mist/75 md:text-[15px] transition-colors hover:text-cyan ${link.desktopOnly ? "hidden md:inline" : ""}`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/login"
            className="whitespace-nowrap rounded-[4px] bg-cyan px-3.5 py-1.5 font-pixel text-[13px] md:px-5 md:py-2 md:text-[15px] font-bold text-void transition-transform hover:-translate-y-0.5 glow-cyan"
          >
            Login
          </Link>
        </div>
      </nav>
    </header>
  );
}
