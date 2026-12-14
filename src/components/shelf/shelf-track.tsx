"use client";

import { motion, useScroll, useSpring, useTransform, useVelocity } from "motion/react";
import { Fragment, useEffect, useRef, useState } from "react";
import type { ShelfGroup } from "@/lib/shelf";
import { CASE_DEPTH, Spine } from "./spine";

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
  const velocity = useVelocity(x);
  const tilt = useSpring(useTransform(velocity, [-2200, 0, 2200], [-20, 0, 20], { clamp: true }), {
    stiffness: 160,
    damping: 30,
  });
  const progress = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const visible = groups.filter((group) => group.entries.length > 0);

  return (
    <div ref={sectionRef} className="relative" style={{ height: `calc(100vh + ${distance}px)` }}>
      <div className="sticky top-14 flex h-[calc(100vh-3.5rem)] flex-col justify-center py-6">
        <div className="cabinet overflow-hidden rounded-[6px] bg-cabinet p-2 shadow-[0_40px_60px_-30px_rgb(0_0_0/0.45)] md:p-3">
          <div
            ref={viewportRef}
            className="relative overflow-hidden rounded-[3px] border border-white/5 bg-[radial-gradient(ellipse_at_50%_20%,#2e2720_0%,#15120f_75%)]"
            style={{ perspective: "1500px", perspectiveOrigin: "50% 42%" }}
          >
            <motion.div
              ref={trackRef}
              className="relative flex w-max items-end gap-[3px] px-[12vw] pb-0 pt-24 [transform-style:preserve-3d]"
              style={{ x }}
            >
              {visible.map((group) => (
                <Fragment key={group.key}>
                  <div className="mx-8 flex shrink-0 flex-col items-center gap-3 self-end first:ml-0">
                    <div
                      className="flex w-10 items-center justify-center rounded-[2px] bg-paper/95 shadow-[4px_6px_14px_rgb(0_0_0/0.5)]"
                      style={{ height: "calc(var(--shelf-h) * 0.5)" }}
                    >
                      <span className="vertical-text text-[10px] font-semibold uppercase tracking-[0.24em] text-ink">
                        {group.label}
                        <span className="ml-2 font-mono text-muted">
                          {String(group.entries.length).padStart(2, "0")}
                        </span>
                      </span>
                    </div>
                  </div>
                  {group.entries.map((entry, index) => (
                    <Spine key={entry.id} entry={entry} index={index} tilt={tilt} />
                  ))}
                </Fragment>
              ))}
              {visible.length === 0 && (
                <p className="py-24 font-serif text-[15px] italic text-paper/40">Nothing on this shelf yet.</p>
              )}
              <div
                className="pointer-events-none absolute inset-x-0 top-full origin-top bg-gradient-to-b from-[#4a4036] to-[#2a231d]"
                style={{ height: CASE_DEPTH, transform: "rotateX(90deg)" }}
              />
            </motion.div>
            <div className="relative h-3 bg-gradient-to-b from-plank to-[#221d18] shadow-[0_14px_20px_-8px_rgb(0_0_0/0.8)]" />
            <div className="h-10" />
          </div>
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
