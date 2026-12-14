import Link from "next/link";

export function SiteHeader({ label }: { label: string }) {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur">
      <div className="mx-auto grid h-14 max-w-[1440px] grid-cols-2 items-center md:grid-cols-3 px-5 md:px-10">
        <Link href="/" className="justify-self-start text-[17px] font-semibold tracking-tight">
          playlog
        </Link>
        <span className="hidden justify-self-center font-serif md:block text-[14px] text-ink/80">{label}</span>
        <nav className="flex gap-5 whitespace-nowrap justify-self-end text-[10.5px] font-semibold uppercase tracking-[0.18em] md:gap-8">
          <Link href="/shelf" className="transition-opacity hover:opacity-60">
            Shelf
          </Link>
          <Link href="/search" className="transition-opacity hover:opacity-60">
            Add game
          </Link>
        </nav>
      </div>
    </header>
  );
}
