import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { FooterShelf } from "@/components/shared/spines";
import { BUTTON, CREATOR_URL, ISSUES_URL, NAV_LINKS, REPO_URL, USER_LINKS, USER_SHORTCUTS } from "@/lib/site";

function Icon({ children }: { children: ReactNode }) {
  return (
    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-mist text-void">
      <svg
        viewBox="0 0 20 20"
        className="h-[18px] w-[18px]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {children}
      </svg>
    </span>
  );
}

const CHANNELS = [
  {
    name: "GitHub",
    handle: "hanseeeh/PlayLog",
    href: REPO_URL,
    icon: <path d="M10 2.8l2.2 4.5 4.9.7-3.5 3.4.8 4.9L10 14l-4.4 2.3.8-4.9-3.5-3.4 4.9-.7z" />,
  },
  {
    name: "Issues",
    handle: "Report a bug",
    href: ISSUES_URL,
    icon: (
      <>
        <rect x="6" y="6" width="8" height="10" rx="4" />
        <path d="M10 9v4M3.5 10H6M14 10h2.5M4.5 5.5L7 7.5M15.5 5.5L13 7.5M4.5 15.5L6.5 14M15.5 15.5L13.5 14" />
      </>
    ),
  },
  {
    name: "Creator",
    handle: "@hanseeeh",
    href: CREATOR_URL,
    icon: (
      <>
        <circle cx="10" cy="7" r="3.2" />
        <path d="M3.8 16.5c1.2-3 3.5-4.4 6.2-4.4s5 1.4 6.2 4.4" />
      </>
    ),
  },
];

const GUEST = {
  home: "/",
  links: NAV_LINKS,
  heading: ["Start your game shelf", "right now"],
  action: { label: "Start your shelf", href: "/login?new" },
};
const USER = {
  home: "/home",
  links: [...USER_LINKS, ...USER_SHORTCUTS],
  heading: ["Keep your shelf", "up to date"],
  action: { label: "Open my library", href: "/home/library" },
};

export function SiteFooter({ signedIn = false }: { signedIn?: boolean }) {
  const { home, links, heading, action } = signedIn ? USER : GUEST;
  return (
    <footer className="relative overflow-hidden pt-16 md:pt-24">
      <div className="mx-auto grid max-w-[1920px] gap-14 px-5 md:px-10 lg:grid-cols-[1fr_1.15fr_1.2fr] xl:grid-cols-[1fr_1fr_1.6fr] lg:items-end lg:gap-10">
        <div>
          <Link href={home} className="flex items-center gap-3">
            <Image src="/logo.png" alt="" width={64} height={64} className="h-14 w-14" />
            <span className="wordmark text-[26px] uppercase tracking-[-0.03em]">PlayLog</span>
          </Link>
          <nav aria-label="Footer" className="mt-8">
            <ul className="space-y-3 text-[17px] text-mist/75">
              {links.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="transition-colors hover:text-mist">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <p className="mt-10 text-[14px] text-mist/50">© 2026 PlayLog. All rights reserved.</p>
        </div>

        <div>
          <p className="text-[15px] font-semibold">Find PlayLog</p>
          <ul className="mt-4 space-y-3">
            {CHANNELS.map((channel) => (
              <li key={channel.name}>
                <a
                  href={channel.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-[18px] bg-mist/[0.05] px-4 py-3.5 ring-1 ring-mist/10 transition-colors hover:bg-mist/[0.09] hover:ring-lilac/50"
                >
                  <Icon>{channel.icon}</Icon>
                  <span className="text-[17px] font-semibold">{channel.name}</span>
                  <span className="min-w-0 truncate text-[16px] text-mist/60">{channel.handle}</span>
                  <svg
                    viewBox="0 0 20 20"
                    className="ml-auto h-4 w-4 shrink-0 text-mist/40 transition-colors group-hover:text-lilac"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <path d="M8 4H4.5v11.5H16V12M11 4h5v5M16 4l-7 7" />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:text-right">
          <FooterShelf />
          <div className="mt-2 h-2 rounded-[2px] bg-lilac" />
          <h2 className="wordmark mt-8 whitespace-nowrap text-[clamp(1rem,5vw,2.75rem)] uppercase leading-[0.98] tracking-[-0.03em] lg:text-[1.75vw] xl:text-[min(2.15vw,2.6rem)]">
            {heading.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h2>
          <div className="mt-6 flex flex-wrap gap-3 lg:justify-end">
            <Link href={action.href} className={BUTTON.primary}>
              {action.label}
            </Link>
            <a href={REPO_URL} target="_blank" rel="noopener noreferrer" className={BUTTON.outline}>
              Star on GitHub
            </a>
          </div>
        </div>
      </div>

      <div aria-hidden="true" className="relative mx-auto mt-16 max-w-[1920px] px-5 pb-24 md:mt-24 md:px-10 md:pb-0">
        <svg viewBox="0 0 1000 158" className="block w-full [filter:drop-shadow(0_-6px_40px_rgb(151_125_255/0.35))]">
          <defs>
            <linearGradient id="footer-mark" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#f2e6ee" />
              <stop offset="40%" stopColor="#977dff" />
              <stop offset="100%" stopColor="#0033ff" />
            </linearGradient>
          </defs>
          <text
            x="0"
            y="200"
            textLength="1000"
            lengthAdjust="spacingAndGlyphs"
            fill="url(#footer-mark)"
            className="wordmark"
            style={{ fontSize: 268 }}
          >
            PLAYLOG
          </text>
        </svg>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[85%] bg-gradient-to-t from-void via-void/70 to-transparent" />
        <div className="drift-a pointer-events-none absolute bottom-[8%] left-[4%] h-[45%] w-[42%] rounded-full bg-mist/10 blur-3xl" />
        <div className="drift-b pointer-events-none absolute bottom-[18%] right-[6%] h-[40%] w-[38%] rounded-full bg-lilac/15 blur-3xl" />
        <div className="drift-b pointer-events-none absolute bottom-0 left-[30%] h-[35%] w-[40%] rounded-full bg-mist/[0.07] blur-2xl" />
      </div>
    </footer>
  );
}
