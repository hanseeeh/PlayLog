'use client';

import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { Fragment, useEffect, useRef, useState, type ReactNode } from "react";
import { EASE } from "@/lib/motion";

type Spine = {
  title: string;
  rating: number;
  hours: number;
  color: string;
  ink: string;
  cap: string;
  year: string;
  status: string;
  platform: string;
};

const SHELF: Spine[] = [
  {
    title: "Inside",
    rating: 4,
    hours: 4,
    color: "#0600ab",
    ink: "#977dff",
    cap: "PC",
    year: "2023",
    status: "Completed",
    platform: "PC",
  },
  {
    title: "Hades",
    rating: 4.5,
    hours: 64,
    color: "linear-gradient(180deg, #977dff, #0033ff 65%, #0600ab)",
    ink: "#f2e6ee",
    cap: "NSW",
    year: "2024",
    status: "Completed",
    platform: "Switch",
  },
  {
    title: "Celeste",
    rating: 5,
    hours: 22,
    color: "#f2e6ee",
    ink: "#0600ab",
    cap: "PC",
    year: "2023",
    status: "Completed",
    platform: "PC",
  },
  {
    title: "Elden Ring",
    rating: 5,
    hours: 142,
    color: "#0a1280",
    ink: "#977dff",
    cap: "PS5",
    year: "2023",
    status: "Playing",
    platform: "PS5",
  },
  {
    title: "Tunic",
    rating: 3.5,
    hours: 18,
    color: "#977dff",
    ink: "#00033d",
    cap: "PC",
    year: "2024",
    status: "Playing",
    platform: "PC",
  },
  {
    title: "Outer Wilds",
    rating: 5,
    hours: 30,
    color: "#0033ff",
    ink: "#f2e6ee",
    cap: "PC",
    year: "2024",
    status: "Completed",
    platform: "PC",
  },
  {
    title: "Balatro",
    rating: 4,
    hours: 88,
    color: "#11187a",
    ink: "#f2e6ee",
    cap: "PC",
    year: "2024",
    status: "Playing",
    platform: "PC",
  },
  {
    title: "Journey",
    rating: 3,
    hours: 3,
    color: "#c9bdff",
    ink: "#0600ab",
    cap: "PS4",
    year: "2023",
    status: "Completed",
    platform: "PS5",
  },
  {
    title: "Stardew Valley",
    rating: 4.5,
    hours: 120,
    color: "linear-gradient(180deg, #0033ff, #0600ab)",
    ink: "#f2e6ee",
    cap: "NSW",
    year: "2024",
    status: "Playing",
    platform: "Switch",
  },
  {
    title: "Portal 2",
    rating: 4,
    hours: 12,
    color: "#e6dcf7",
    ink: "#0033ff",
    cap: "PC",
    year: "2023",
    status: "Completed",
    platform: "PC",
  },
];

function spineSize(spine: Spine, height: number) {
  return {
    height: Math.round(height * (0.55 + (spine.rating / 5) * 0.45)),
    width: Math.round(Math.min(64, Math.max(26, 20 + Math.log2(spine.hours + 1) * 6))),
  };
}

function MiniSpine({ spine, height }: { spine: Spine; height: number }) {
  const size = spineSize(spine, height);
  return (
    <div
      className="flex shrink-0 flex-col items-center justify-between overflow-hidden rounded-[3px] py-2 shadow-[inset_-4px_0_0_rgb(0_0_0/0.18)]"
      style={{ ...size, background: spine.color, color: spine.ink }}
    >
      <span className="text-[8px] font-bold opacity-80">{spine.cap}</span>
      <span className="wordmark min-h-0 rotate-180 truncate text-[13px] uppercase leading-none tracking-[-0.02em] [writing-mode:vertical-rl]">
        {spine.title}
      </span>
      <span className="h-1 w-3 rounded-full opacity-60" style={{ background: spine.ink }} />
    </div>
  );
}

function Frame({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`rounded-[22px] bg-mist/[0.05] p-5 shadow-[0_30px_60px_-30px_rgb(0_0_0/0.8)] backdrop-blur-sm sm:p-7 ${className}`}
    >
      {children}
    </div>
  );
}

const HIDDEN = { opacity: 0, y: 28 };
const SHOWN = { opacity: 1, y: 0 };
const QUICK = { duration: 0.2 };
const ITEM = { hidden: { opacity: 0, y: 10 }, shown: { opacity: 1, y: 0 } };

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { amount: 0.3 });
  const reduce = useReducedMotion();
  return { ref, show: seen || !!reduce, reduce: !!reduce };
}

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const { ref, show, reduce } = useReveal();
  return (
    <div ref={ref} className={className}>
      <motion.div
        className="h-full"
        initial={reduce ? false : HIDDEN}
        animate={show ? SHOWN : HIDDEN}
        transition={show ? { duration: 0.7, ease: EASE, delay } : QUICK}
      >
        {children}
      </motion.div>
    </div>
  );
}

function Replay({ children }: { children: (play: boolean, reduce: boolean) => ReactNode }) {
  const { ref, show, reduce } = useReveal();
  return (
    <div ref={ref}>
      <Fragment key={show ? "on" : "off"}>{children(show, reduce)}</Fragment>
    </div>
  );
}

export function ShelfPreview() {
  const { ref, show, reduce } = useReveal();
  return (
    <div ref={ref}>
      <Frame>
        <div className="flex items-center justify-between text-[13px] text-mist/60">
          <span>Your shelf</span>
          <span>{SHELF.length} games</span>
        </div>
        <div className="mt-6 overflow-hidden">
          <div className="flex items-end gap-[3px]">
            {SHELF.map((spine, index) => (
              <motion.div
                key={spine.title}
                className="origin-bottom"
                initial={reduce ? false : { scaleY: 0, opacity: 0 }}
                animate={show ? { scaleY: 1, opacity: 1 } : { scaleY: 0, opacity: 0 }}
                transition={show ? { duration: 0.6, ease: EASE, delay: 0.15 + index * 0.06 } : QUICK}
                whileHover={{ y: -10 }}
              >
                <MiniSpine spine={spine} height={250} />
              </motion.div>
            ))}
          </div>
          <div className="h-2 rounded-[2px] bg-lilac" />
        </div>
      </Frame>
    </div>
  );
}

const QUERY = "hollow";

const RESULTS = [
  { title: "Hollow Knight", year: "2017", picked: true },
  { title: "Hollow Knight: Silksong", year: "2025", picked: false },
];

const PICK_STATUS = ["Playing", "Completed", "Backlog"];

function LogDemo({ play, reduce }: { play: boolean; reduce: boolean }) {
  const [typed, setTyped] = useState(0);
  const length = reduce ? QUERY.length : typed;

  useEffect(() => {
    if (!play || reduce || typed >= QUERY.length) return;
    const id = setTimeout(() => setTyped((count) => count + 1), typed === 0 ? 400 : 110);
    return () => clearTimeout(id);
  }, [play, reduce, typed]);

  const done = length >= QUERY.length;

  return (
    <Frame>
      <div className="flex items-center gap-3 rounded-full bg-void/70 px-5 py-3 text-[15px]">
        <svg viewBox="0 0 20 20" className="h-4 w-4 shrink-0 text-mist/50" aria-hidden="true">
          <circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" strokeWidth="2" />
          <path d="M13 13L17 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <span>{QUERY.slice(0, length)}</span>
        <span className="-ml-2 h-4 w-px animate-pulse bg-lilac" />
      </div>
      <div className="mt-4 min-h-[262px]">
        <AnimatePresence>
          {done && (
            <motion.ul
              className="space-y-2"
              initial={reduce ? false : "hidden"}
              animate="shown"
              variants={{ shown: { transition: { staggerChildren: 0.12 } } }}
            >
              {RESULTS.map((result) => (
                <motion.li
                  key={result.title}
                  variants={ITEM}
                  transition={{ duration: 0.4, ease: EASE }}
                  className={`rounded-[14px] px-4 py-3 ${result.picked ? "bg-lilac/[0.08] ring-1 ring-lilac/50" : ""}`}
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="font-semibold">{result.title}</span>
                    <span className="text-[13px] text-mist/50">{result.year}</span>
                  </div>
                  {result.picked && (
                    <motion.div
                      initial={reduce ? false : { opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      transition={{ duration: 0.5, ease: EASE, delay: 0.5 }}
                      className="overflow-hidden"
                    >
                      <div className="space-y-4 pt-4">
                        <div className="flex flex-wrap gap-2">
                          {PICK_STATUS.map((status) => (
                            <span
                              key={status}
                              className={`rounded-full px-3 py-1 text-[13px] ${status === "Completed" ? "bg-lilac font-semibold text-void" : "bg-mist/[0.08] text-mist/70"}`}
                            >
                              {status}
                            </span>
                          ))}
                        </div>
                        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[14px]">
                          <span className="flex items-center gap-1" aria-label="Rated 5 of 5">
                            {[0, 1, 2, 3, 4].map((star) => (
                              <motion.span
                                key={star}
                                className="h-3 w-3 rounded-[2px] bg-lilac"
                                initial={reduce ? false : { scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ delay: 0.9 + star * 0.08, type: "spring", stiffness: 500, damping: 18 }}
                              />
                            ))}
                          </span>
                          <span className="text-mist/70">42 hours</span>
                          <span className="text-mist/70">PC</span>
                        </div>
                        <span className="inline-block rounded-full bg-mist px-4 py-2 text-[14px] font-semibold text-void">
                          Put on shelf
                        </span>
                      </div>
                    </motion.div>
                  )}
                </motion.li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
    </Frame>
  );
}

export function LogPreview() {
  return <Replay>{(play, reduce) => <LogDemo play={play} reduce={reduce} />}</Replay>;
}

const DETAILS = [
  { label: "Rating", value: "4.5 / 5" },
  { label: "Played", value: "64 hours" },
  { label: "Platform", value: "Switch" },
  { label: "Started", value: "3 Feb 2024" },
  { label: "Finished", value: "28 Mar 2024" },
];

export function EntryPreview() {
  const { ref, show, reduce } = useReveal();
  return (
    <div ref={ref} className="flex items-end gap-5 sm:gap-7">
      <motion.div
        initial={reduce ? false : { y: 60, rotate: -8, opacity: 0 }}
        animate={show ? { y: 0, rotate: 0, opacity: 1 } : { y: 60, rotate: -8, opacity: 0 }}
        transition={show ? { duration: 0.8, ease: EASE } : QUICK}
      >
        <MiniSpine spine={SHELF[1]} height={330} />
      </motion.div>
      <Frame className="min-w-0 flex-1">
        <motion.div
          initial={reduce ? false : "hidden"}
          animate={show ? "shown" : "hidden"}
          variants={{ shown: { transition: { staggerChildren: 0.08, delayChildren: 0.35 } } }}
        >
          <motion.div variants={ITEM} className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-[26px] font-bold tracking-[-0.01em]">Hades</h3>
            <span className="rounded-full bg-lilac px-3 py-1 text-[13px] font-semibold text-void">Completed</span>
          </motion.div>
          <dl className="mt-7 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3">
            {DETAILS.map((detail) => (
              <motion.div key={detail.label} variants={ITEM}>
                <dt className="text-[13px] text-mist/55">{detail.label}</dt>
                <dd className="mt-1 text-[16px] font-semibold">{detail.value}</dd>
              </motion.div>
            ))}
          </dl>
          <motion.blockquote variants={ITEM} className="mt-7 text-[16px] leading-[1.6] text-mist/80">
            One more run turned into three weeks. Every escape attempt taught me something, and the story kept rewarding
            me for failing.
          </motion.blockquote>
        </motion.div>
      </Frame>
    </div>
  );
}

const GROUP_BY = ["Year", "Status", "Platform"] as const;

type GroupKey = (typeof GROUP_BY)[number];

const FIELD: Record<GroupKey, keyof Spine> = { Year: "year", Status: "status", Platform: "platform" };

function groupsFor(key: GroupKey) {
  const field = FIELD[key];
  const labels = [...new Set(SHELF.map((spine) => String(spine[field])))].sort().reverse().slice(0, 2);
  return labels.map((label) => ({ label, spines: SHELF.filter((spine) => spine[field] === label).slice(0, 4) }));
}

const GROUPS = Object.fromEntries(GROUP_BY.map((key) => [key, groupsFor(key)])) as Record<
  GroupKey,
  ReturnType<typeof groupsFor>
>;

function SortDemo({ play, reduce }: { play: boolean; reduce: boolean }) {
  const [active, setActive] = useState(0);
  const key = GROUP_BY[active];

  useEffect(() => {
    if (!play || reduce) return;
    const id = setInterval(() => setActive((index) => (index + 1) % GROUP_BY.length), 2800);
    return () => clearInterval(id);
  }, [play, reduce]);

  return (
    <Frame>
      <div className="flex flex-wrap items-center gap-3 text-[14px]">
        <span className="text-mist/60">Group by</span>
        <div className="flex rounded-full bg-void/70 p-1">
          {GROUP_BY.map((option, index) => (
            <button
              key={option}
              type="button"
              onClick={() => setActive(index)}
              className={`relative rounded-full px-3.5 py-1.5 transition-colors ${option === key ? "font-semibold text-void" : "text-mist/70 hover:text-mist"}`}
            >
              {option === key && (
                <motion.span
                  layoutId="group-pill"
                  className="absolute inset-0 rounded-full bg-lilac"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                />
              )}
              <span className="relative">{option}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="mt-7 grid min-h-[230px] grid-cols-2 gap-6">
        <AnimatePresence mode="popLayout" initial={false}>
          {GROUPS[key].map((group) => (
            <motion.div
              key={`${key}-${group.label}`}
              className="min-w-0"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.45, ease: EASE }}
            >
              <p className="wordmark truncate text-[22px] tracking-[-0.02em]">{group.label}</p>
              <div className="mt-3 flex items-end gap-[3px] overflow-hidden">
                {group.spines.map((spine) => (
                  <MiniSpine key={spine.title} spine={spine} height={170} />
                ))}
              </div>
              <div className="h-1.5 rounded-[2px] bg-lilac" />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </Frame>
  );
}

export function SortPreview() {
  return <Replay>{(play, reduce) => <SortDemo play={play} reduce={reduce} />}</Replay>;
}

const FOOTER_SPINES = [SHELF[0], SHELF[3], SHELF[1], SHELF[2], SHELF[5], SHELF[8], SHELF[4]];

export function FooterShelf() {
  return (
    <div aria-hidden="true" className="flex items-end justify-end gap-[3px]">
      {FOOTER_SPINES.map((spine, index) => (
        <motion.div
          key={spine.title}
          className="origin-bottom"
          style={index === FOOTER_SPINES.length - 1 ? { rotate: "12deg", marginLeft: 14 } : undefined}
          whileHover={{ y: -10 }}
        >
          <MiniSpine spine={spine} height={190} />
        </motion.div>
      ))}
    </div>
  );
}
