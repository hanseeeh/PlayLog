"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { ShelfSpine } from "@/components/landing/landing-shelf";
import type { Entry } from "@/lib/types";

function describe(entry: Entry) {
  const parts = [`${entry.rating} of 5`, `${entry.hours} hours`, entry.platform].filter(Boolean);
  return parts.join(", ");
}

export function HeroShelf({ entries }: { entries: Entry[] }) {
  const reduce = useReducedMotion();
  const [active, setActive] = useState<Entry | null>(null);

  return (
    <div style={{ ["--shelf-h" as string]: "clamp(190px, 30vw, 330px)" }}>
      <div className="no-scrollbar overflow-x-auto">
        <ul className="mx-auto flex w-max items-end gap-[3px] px-5 md:px-10" onMouseLeave={() => setActive(null)}>
          {entries.map((entry, index) => (
            <motion.li
              key={entry.id}
              initial={reduce ? false : { y: 60, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.25 + index * 0.035, type: "spring", stiffness: 260, damping: 24 }}
              className="shrink-0"
            >
              <Link
                href={`/game/${entry.game.slug}`}
                aria-label={`${entry.game.title}, ${describe(entry)}`}
                onMouseEnter={() => setActive(entry)}
                onFocus={() => setActive(entry)}
                onBlur={() => setActive(null)}
                className="block rounded-[2px] transition-transform duration-200 ease-out hover:-translate-y-4 focus-visible:-translate-y-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan"
              >
                <ShelfSpine entry={entry} />
              </Link>
            </motion.li>
          ))}
        </ul>
      </div>
      <div className="h-3 bg-daisy-light" />
      <div className="bg-daisy">
        <p
          aria-live="polite"
          className="mx-auto flex h-14 max-w-[1280px] items-center gap-3 px-5 text-[15px] text-mist md:px-10"
        >
          {active ? (
            <>
              <span className="font-pixel text-[18px]">{active.game.title}</span>
              <span className="text-mist/70">{describe(active)}</span>
            </>
          ) : (
            <span className="text-mist/70">
              <span className="hidden md:inline">Point at a spine to read it. Click to pull it out.</span>
              <span className="md:hidden">Swipe along the shelf. Tap a spine to pull it out.</span>
            </span>
          )}
        </p>
      </div>
    </div>
  );
}
