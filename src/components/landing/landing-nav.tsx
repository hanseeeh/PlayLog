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
        <Link href="/" className="flex items-center gap-2.5 text-cream">
          <span className="flex h-7 items-end gap-[2px]" aria-hidden="true">
            <span className="h-5 w-[5px] rounded-[1px] bg-wood-light" />
            <span className="h-7 w-[6px] rounded-[1px] bg-cream" />
            <span className="h-6 w-[4px] origin-bottom-left rotate-12 rounded-[1px] bg-star" />
          </span>
          <span className="text-[19px] font-semibold tracking-tight">playlog</span>
        </Link>
        <div className="flex items-center gap-5 md:gap-9">
          {LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className={`text-[13px] text-cream/75 transition-colors hover:text-cream ${link.desktopOnly ? "hidden md:inline" : ""}`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/login"
            className="wood rounded-full px-5 py-2 text-[13px] font-semibold text-cream shadow-[inset_0_1px_0_rgb(255_255_255/0.3),0_6px_16px_-6px_rgb(0_0_0/0.6)] transition-transform hover:-translate-y-0.5"
          >
            Login
          </Link>
        </div>
      </nav>
    </header>
  );
}
