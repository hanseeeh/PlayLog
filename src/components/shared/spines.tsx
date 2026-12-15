'use client';

import { motion } from "motion/react";

export type Spine = {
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

export const SHELF: Spine[] = [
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

export function MiniSpine({ spine, height }: { spine: Spine; height: number }) {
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
