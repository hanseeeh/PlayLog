"use client";

import { motion, type MotionValue, useAnimate } from "motion/react";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef } from "react";
import { GameCover } from "@/components/cover/game-cover";
import { STATUS_META } from "@/lib/shelf";
import { buildSpine } from "@/lib/spine";
import type { Entry } from "@/lib/types";
import { CaseFace, GeneratedFace } from "./spine-faces";

export const CASE_DEPTH = "calc(var(--shelf-h) * 0.42)";

const CASE_ORIGIN = "50% 50% calc(var(--shelf-h) * -0.21)";

const EASE = [0.2, 0.8, 0.2, 1] as const;

export function Spine({ entry, index, tilt }: { entry: Entry; index: number; tilt: MotionValue<number> }) {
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

  useEffect(() => {
    pulling.current = false;
    const el = scope.current;
    if (!el) return;
    animate(el, { y: 0, z: 0, rotateY: 0 }, { duration: 0 });
  }, [animate, scope]);

  const pull = async () => {
    const el = scope.current;
    if (!el || pulling.current) return;
    pulling.current = true;
    await animate(el, { y: -24, z: 180, rotateY: -64 }, { duration: 0.45, ease: EASE });
    router.push(href);
  };

  return (
    <motion.div
      initial={{ y: 40 }}
      animate={{ y: 0 }}
      transition={{ delay: index * 0.02, duration: 0.5, ease: EASE }}
      className="relative shrink-0 [transform-style:preserve-3d]"
      style={{ width: style.width, height: `calc(var(--shelf-h) * ${style.heightRatio})` }}
    >
      <motion.div
        className="group relative h-full w-full [transform-style:preserve-3d]"
        style={{ rotateY: tilt, transformOrigin: CASE_ORIGIN }}
      >
        <div className="relative h-full w-full transition-transform duration-200 ease-out [transform-style:preserve-3d] group-hover:-translate-y-3 group-has-[:focus-visible]:-translate-y-3">
          <button
            ref={scope}
            type="button"
            aria-label={`${game.title}, ${STATUS_META[entry.status].label}${entry.rating ? `, rated ${entry.rating} of 5` : ""}`}
            onMouseEnter={() => router.prefetch(href)}
            onFocus={() => router.prefetch(href)}
            onClick={pull}
            className="relative block h-full w-full cursor-pointer outline-none [transform-style:preserve-3d]"
            style={{ transformOrigin: CASE_ORIGIN }}
          >
            <span
              className="absolute inset-0 flex flex-col overflow-hidden rounded-[2px] shadow-[inset_0_0_0_1px_rgb(0_0_0/0.15)] group-has-[:focus-visible]:outline-2 group-has-[:focus-visible]:outline-offset-2 group-has-[:focus-visible]:outline-signal"
              style={{ background: style.base, color: style.ink }}
            >
              {game.steamAppId ? (
                <CaseFace appId={game.steamAppId} year={year} platform={entry.platform} />
              ) : (
                <GeneratedFace title={title} year={year} platform={entry.platform} style={style} />
              )}
              <span className="spine-sheen pointer-events-none absolute inset-0" />
            </span>

            <span
              className="absolute left-0 top-0 w-full origin-top"
              style={{ height: CASE_DEPTH, background: style.shade, transform: "rotateX(90deg)" }}
            />
            <span
              className="absolute left-full top-0 h-full origin-left overflow-hidden"
              style={{ width: CASE_DEPTH, transform: "rotateY(90deg)" }}
            >
              <GameCover game={game} sizes="200px" eager className="aspect-auto! h-full w-full rounded-none!" />
              <span className="absolute inset-0 bg-[linear-gradient(90deg,rgb(0_0_0/0.35),rgb(0_0_0/0)_30%)]" />
            </span>
            <span
              className="absolute right-full top-0 h-full origin-right"
              style={{ width: CASE_DEPTH, transform: "rotateY(-90deg)", background: style.shade }}
            />
          </button>

          <span className="pointer-events-none absolute bottom-full left-1/2 z-30 mb-3 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-[3px] bg-paper px-2.5 py-1.5 text-left opacity-0 shadow-lg transition duration-150 group-hover:translate-y-0 group-hover:opacity-100 group-has-[:focus-visible]:translate-y-0 group-has-[:focus-visible]:opacity-100">
            <span className="block font-serif text-[13px] leading-tight text-ink">{game.title}</span>
            <span className="block text-[10px] uppercase tracking-[0.14em] text-muted">
              {entry.rating ? `${entry.rating} / 5` : "Unrated"}
              {entry.hours ? ` · ${entry.hours}h` : ""}
            </span>
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
}
