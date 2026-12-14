"use client";

import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { ShelfGroup } from "@/lib/shelf";
import { Spine } from "./spine";

export function ShelfTrack({ groups }: { groups: ShelfGroup[] }) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);

  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;
    const observer = new ResizeObserver(() => {
      setDistance(Math.max(0, track.offsetWidth - viewport.clientWidth));
    });
    observer.observe(track);
    observer.observe(viewport);
    return () => observer.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const rawX = useTransform(scrollYProgress, [0, 1], [0, -distance]);
  const x = useSpring(rawX, { stiffness: 140, damping: 26, mass: 0.5 });
  const progress = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const visible = groups.filter((group) => group.entries.length > 0);

  return (
    <div ref={sectionRef} className="relative" style={{ height: `calc(100vh + ${distance}px)` }}>
      <div className="sticky top-14 flex h-[calc(100vh-3.5rem)] flex-col justify-center py-6">
        <div ref={viewportRef} className="shelf-wall relative overflow-hidden rounded-[4px]">
          <motion.div ref={trackRef} className="relative flex w-max items-end gap-14 px-[10vw] pt-28" style={{ x }}>
            {visible.map((group) => (
              <section key={group.key} aria-label={group.label} className="relative flex items-end gap-[3px]">
                <h2 className="absolute -top-16 left-0 flex items-baseline gap-2 whitespace-nowrap">
                  <span className="text-[10.5px] font-semibold uppercase tracking-[0.22em] text-ink/70">
                    {group.label}
                  </span>
                  <span className="font-mono text-[10px] text-ink/40">
                    {String(group.entries.length).padStart(2, "0")}
                  </span>
                </h2>
                {group.entries.map((entry, index) => (
                  <Spine
                    key={entry.id}
                    entry={entry}
                    index={index}
                    lean={group.entries.length > 2 && index === group.entries.length - 1}
                  />
                ))}
              </section>
            ))}
            {visible.length === 0 && (
              <p className="py-24 font-serif text-[15px] italic text-ink/40">Nothing on this shelf yet.</p>
            )}
          </motion.div>
          <div className="shelf-plank relative h-5" />
          <div className="h-12" />
        </div>
        <div className="mt-5 flex items-center gap-4">
          <div className="h-px flex-1 bg-line">
            <motion.div className="h-px bg-ink" style={{ width: progress }} />
          </div>
          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">Scroll to browse</span>
        </div>
      </div>
    </div>
  );
}
