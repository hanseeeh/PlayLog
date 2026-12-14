"use client";

import { motion, useAnimate } from "motion/react";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef } from "react";
import { STATUS_META } from "@/lib/shelf";
import { buildSpine } from "@/lib/spine";
import type { Entry } from "@/lib/types";
import { CaseFace, GeneratedFace } from "./spine-faces";

const EASE = [0.2, 0.8, 0.2, 1] as const;

const LEAN_ANGLE = 8;

export function Spine({ entry, index, lean = false }: { entry: Entry; index: number; lean?: boolean }) {
  const router = useRouter();
  const [scope, animate] = useAnimate<HTMLButtonElement>();
  const pulling = useRef(false);
  const { game } = entry;
  const title = game.spineTitle ?? game.title;
  const href = `/game/${game.slug}`;
  const year = game.releaseDate.slice(0, 4);
  const style = useMemo(
    () => buildSpine({ slug: game.slug, title, palette: game.palette, rating: entry.rating, hours: entry.hours }),
    [game.slug, game.palette, title, entry.rating, entry.hours],
  );
  const height = `calc(var(--shelf-h) * ${style.heightRatio})`;
  const leanGap = `calc(var(--shelf-h) * ${style.heightRatio} * ${Math.sin((LEAN_ANGLE * Math.PI) / 180).toFixed(3)})`;

  useEffect(() => {
    pulling.current = false;
    const el = scope.current;
    if (!el) return;
    animate(el, { y: 0, rotate: 0, scale: 1 }, { duration: 0 });
  }, [animate, scope]);

  const pull = async () => {
    const el = scope.current;
    if (!el || pulling.current) return;
    pulling.current = true;
    await animate(el, { y: -64, rotate: -3, scale: 1.05 }, { duration: 0.34, ease: EASE });
    router.push(href);
  };

  return (
    <motion.div
      initial={{ y: 40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: index * 0.02, duration: 0.5, ease: EASE }}
      className="relative shrink-0"
      style={{ width: style.width, height, marginRight: lean ? leanGap : undefined }}
    >
      <div
        className="group relative h-full w-full origin-bottom-right"
        style={{ transform: lean ? `rotate(${LEAN_ANGLE}deg)` : undefined }}
      >
        <div className="relative h-full w-full transition-transform duration-200 ease-out group-hover:-translate-y-3 group-has-[:focus-visible]:-translate-y-3">
          <button
            ref={scope}
            type="button"
            aria-label={`${game.title}, ${STATUS_META[entry.status].label}${entry.rating ? `, rated ${entry.rating} of 5` : ""}`}
            onMouseEnter={() => router.prefetch(href)}
            onFocus={() => router.prefetch(href)}
            onClick={pull}
            className="relative block h-full w-full origin-bottom cursor-pointer outline-none"
          >
            <span
              className="absolute inset-0 flex flex-col overflow-hidden rounded-[2px] shadow-[inset_0_0_0_1px_rgb(0_0_0/0.12),5px_2px_10px_-3px_rgb(0_0_0/0.28)] group-has-[:focus-visible]:outline-2 group-has-[:focus-visible]:outline-offset-2 group-has-[:focus-visible]:outline-signal"
              style={{ background: style.base, color: style.ink }}
            >
              {game.steamAppId ? (
                <CaseFace appId={game.steamAppId} year={year} platform={entry.platform} />
              ) : (
                <GeneratedFace title={title} year={year} platform={entry.platform} style={style} />
              )}
              <span className="spine-sheen pointer-events-none absolute inset-0" />
            </span>
          </button>

          <span className="pointer-events-none absolute bottom-full left-1/2 z-30 mb-3 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-[3px] bg-ink px-2.5 py-1.5 text-left opacity-0 shadow-lg transition duration-150 group-hover:translate-y-0 group-hover:opacity-100 group-has-[:focus-visible]:translate-y-0 group-has-[:focus-visible]:opacity-100">
            <span className="block font-serif text-[13px] leading-tight text-paper">{game.title}</span>
            <span className="block text-[10px] uppercase tracking-[0.14em] text-paper/60">
              {entry.rating ? `${entry.rating} / 5` : "Unrated"}
              {entry.hours ? ` · ${entry.hours}h` : ""}
            </span>
          </span>
        </div>
      </div>
    </motion.div>
  );
}
