import Link from "next/link";
import type { CSSProperties } from "react";
import GooeyNav from "@/components/nav/gooey-nav";

const DESKTOP = [
  { label: "Home", href: "/" },
  { label: "About", href: "#about" },
  { label: "Support Us", href: "#support" },
];

const MOBILE = [
  { label: "About", href: "#about" },
  { label: "Support", href: "#support" },
];

const GOOEY = {
  theme: "dark" as const,
  color: "#00f0ff",
  activeTextColor: "#0a0e27",
  colors: ["#00f0ff", "#a68cff", "#e9e8ff"],
  frame: false,
};

export function SiteNav() {
  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 md:top-5 md:px-6">
      <div className="mx-auto flex max-w-[1180px] items-center justify-between gap-2 rounded-full border border-mist/10 bg-void/55 py-1.5 pl-4 pr-1.5 shadow-[0_18px_40px_-18px_rgb(0_0_0/0.8)] backdrop-blur-xl md:py-2 md:pl-8 md:pr-2">
        <Link href="/" className="wordmark shrink-0 text-[15px] uppercase tracking-[-0.03em] md:text-[22px]">
          PlayLog
        </Link>
        <div className="hidden md:block">
          <GooeyNav
            items={DESKTOP}
            size="lg"
            style={{ "--gn-font": "17px", "--gn-x": "22px", "--gn-y": "12px", "--gn-gap": "14px" } as CSSProperties}
            {...GOOEY}
          />
        </div>
        <div className="md:hidden">
          <GooeyNav
            items={MOBILE}
            size="sm"
            style={{ "--gn-font": "14px", "--gn-x": "13px", "--gn-y": "8px", "--gn-gap": "6px" } as CSSProperties}
            {...GOOEY}
          />
        </div>
        <Link
          href="/login"
          className="shrink-0 rounded-full bg-mist px-4 py-2 text-[14px] font-semibold text-void transition-colors hover:bg-cyan md:px-6 md:py-3 md:text-[17px]"
        >
          Login
        </Link>
      </div>
    </header>
  );
}
