'use client';

import { motion, useAnimate, useReducedMotion } from "motion/react";
import { useEffect } from "react";

const LEFT = [
  { title: "Celeste", className: "h-[70%] w-9 bg-mist text-indigo sm:w-11" },
  { title: "Hades", className: "gradient-3 h-[86%] w-12 text-mist sm:w-16" },
  { title: "Inside", className: "hidden h-[58%] w-8 bg-indigo text-lilac sm:flex" },
];
const RIGHT = [
  { title: "Tunic", className: "h-[64%] w-9 bg-lilac text-void sm:w-11" },
  { title: "Elden Ring", className: "h-[92%] w-14 bg-indigo text-lilac sm:w-20" },
  { title: "Portal 2", className: "hidden h-[74%] w-9 bg-cobalt text-mist sm:flex" },
];
const HEIGHTS = ["42%", "60%", "78%", "94%"];
const PIECES = Array.from({ length: 12 }, (_, index) => {
  const angle = (index / 12) * Math.PI * 2;
  return {
    x: Math.cos(angle) * 130,
    y: Math.sin(angle) * 110 - 40,
    rotate: index * 47,
    color: ["bg-lilac", "bg-mist", "bg-cobalt"][index % 3],
  };
});

const TITLE =
  "wordmark min-h-0 rotate-180 truncate uppercase leading-none tracking-[-0.02em] [writing-mode:vertical-rl]";

function Spines({ spines }: { spines: typeof LEFT }) {
  return spines.map(({ title, className }) => (
    <span key={title} className={`flex shrink-0 items-center justify-center rounded-t-[4px] py-3 ${className}`}>
      <span className={`${TITLE} max-h-full text-[14px] sm:text-[17px]`}>{title}</span>
    </span>
  ));
}

export function PlayerShelf({
  name,
  progress,
  misses,
  unlocked,
}: {
  name: string;
  progress: number;
  misses: number;
  unlocked: boolean;
}) {
  const [scope, animate] = useAnimate<HTMLDivElement>();
  const reduce = useReducedMotion();

  useEffect(() => {
    if (misses > 0 && !reduce) animate(scope.current, { rotate: [0, -7, 6, -4, 2, 0] }, { duration: 0.55 });
  }, [misses, reduce, animate, scope]);

  const level = unlocked
    ? HEIGHTS.length - 1
    : Math.min(Math.round(progress * (HEIGHTS.length - 1)), HEIGHTS.length - 1);

  return (
    <div aria-hidden="true">
      <div className="flex h-44 items-end justify-center gap-1.5 sm:h-60 lg:h-[clamp(15rem,40vh,24rem)] lg:justify-start">
        <Spines spines={LEFT} />
        <div ref={scope} className="relative mx-1 flex h-full origin-bottom items-end sm:mx-2">
          <motion.div
            initial={false}
            animate={{ height: HEIGHTS[level], y: unlocked && !reduce ? [0, -34, 0] : 0 }}
            transition={{
              height: reduce ? { duration: 0 } : { type: "spring", stiffness: 220, damping: 16 },
              y: { duration: 0.6 },
            }}
            className="flex w-16 items-center justify-center rounded-t-[5px] border-2 border-b-0 border-mist bg-cobalt py-2 text-white shadow-[0_0_50px_-6px_rgb(151_125_255/0.9)] sm:w-20 sm:py-3"
          >
            <span className={`${TITLE} max-h-full text-[19px] sm:text-[24px]`}>{name || "You"}</span>
          </motion.div>
          {unlocked &&
            !reduce &&
            PIECES.map((piece, index) => (
              <motion.span
                key={index}
                className={`absolute left-1/2 top-1/2 h-4 w-2 rounded-[2px] ${piece.color}`}
                initial={{ x: 0, y: 0, opacity: 1, scale: 0.4 }}
                animate={{ x: piece.x, y: piece.y, rotate: piece.rotate, opacity: 0, scale: 1 }}
                transition={{ duration: 1, ease: "easeOut" }}
              />
            ))}
        </div>
        <Spines spines={RIGHT} />
      </div>
      <div className="h-3 rounded-[3px] bg-lilac shadow-[0_20px_30px_-8px_rgb(0_0_0/0.8)]" />
    </div>
  );
}
