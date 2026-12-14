"use client";

import { motion, useAnimate } from "motion/react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { STATUS_META } from "@/lib/shelf";
import { buildSpine, platformCap, platformCode, SPINE_FONTS } from "@/lib/spine";
import { steamCover, steamLogo } from "@/lib/steam";
import type { Entry } from "@/lib/types";

export function Spine({ entry, index }: { entry: Entry; index: number }) {
  const router = useRouter();
  const [scope, animate] = useAnimate<HTMLButtonElement>();
  const pulling = useRef(false);
  const { game } = entry;
  const title = game.spineTitle ?? game.title;
  const href = `/game/${game.slug}`;
  const style = useMemo(
    () => buildSpine({ slug: game.slug, title, palette: game.palette, rating: entry.rating, hours: entry.hours }),
    [game.slug, game.palette, title, entry.rating, entry.hours],
  );
  const font = SPINE_FONTS[style.font];
  const year = game.releaseDate.slice(0, 4);
  const titleRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const el = titleRef.current;
    if (!el) return;
    const fit = () => {
      let size = style.titleSize;
      el.style.fontSize = `${size}px`;
      for (let i = 0; i < 6 && el.scrollHeight > el.clientHeight + 1 && size > 9; i++) {
        size = Math.max(9, size * (el.clientHeight / el.scrollHeight) * 0.97);
        el.style.fontSize = `${size}px`;
      }
    };
    fit();
    document.fonts.ready.then(fit);
  }, [style.titleSize]);

  useEffect(() => {
    pulling.current = false;
    const el = scope.current;
    if (!el) return;
    animate(el, { y: 0, rotate: 0, scale: 1, zIndex: 0 }, { duration: 0 });
  }, [animate, scope]);

  const pull = async () => {
    const el = scope.current;
    if (!el || pulling.current) return;
    pulling.current = true;
    await animate(el, { y: -56, rotate: -4, scale: 1.06, zIndex: 20 }, { duration: 0.32, ease: [0.2, 0.8, 0.2, 1] });
    router.push(href);
  };

  const titleNode = (
    <span
      ref={titleRef}
      className="vertical-text block max-h-full overflow-hidden text-ellipsis whitespace-nowrap leading-none"
      style={{
        fontFamily: font.family,
        fontWeight: font.weight,
        fontSize: style.titleSize,
        letterSpacing: font.tracking,
        textTransform: font.uppercase ? "uppercase" : "none",
      }}
    >
      {title}
    </span>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.025, duration: 0.4 }}
      className="relative shrink-0"
      style={{ width: style.width, height: `calc(var(--shelf-h) * ${style.heightRatio})` }}
    >
      <button
        ref={scope}
        type="button"
        aria-label={`${game.title}, ${STATUS_META[entry.status].label}${entry.rating ? `, rated ${entry.rating} of 5` : ""}`}
        onMouseEnter={() => router.prefetch(href)}
        onFocus={() => router.prefetch(href)}
        onClick={pull}
        className="group relative block h-full w-full origin-bottom cursor-pointer outline-none"
      >
        <span
          className="absolute inset-0 flex flex-col overflow-hidden rounded-[3px] transition-transform duration-200 ease-out group-hover:-translate-y-3 group-focus-visible:-translate-y-3 shadow-[inset_0_0_0_1px_rgb(0_0_0/0.12),0_1px_0_rgb(255_255_255/0.06)] group-focus-visible:ring-2 group-focus-visible:ring-signal group-focus-visible:ring-offset-2 group-focus-visible:ring-offset-cabinet"
          style={{ background: style.base, color: style.ink }}
        >
          {game.steamAppId ? (
            <CaseFace appId={game.steamAppId} year={year} platform={entry.platform} />
          ) : (
            <>
              {style.layout === "split" ? (
                <span
                  className="flex h-[24%] shrink-0 items-start justify-center pt-2.5 font-mono text-[9px] tracking-wider"
                  style={{ background: style.shade, color: style.shadeInk }}
                >
                  {year}
                </span>
              ) : (
                <span className="flex h-[34px] shrink-0 flex-col items-center justify-start gap-1.5 pt-2.5 font-mono text-[9px] tracking-wider opacity-80">
                  {year}
                  {style.layout === "stripes" && (
                    <span className="flex w-full flex-col gap-[3px]">
                      {[0, 1, 2].map((i) => (
                        <span key={i} className="block h-[3px] w-full" style={{ background: style.accent }} />
                      ))}
                    </span>
                  )}
                </span>
              )}

              <span className="flex min-h-0 flex-1 items-center justify-center px-[3px] py-2.5">
                {style.layout === "label" ? (
                  <span
                    className="flex max-h-full items-center justify-center rounded-[2px] px-[3px] py-2.5"
                    style={{ background: style.label, color: style.labelInk }}
                  >
                    {titleNode}
                  </span>
                ) : (
                  titleNode
                )}
              </span>

              {style.layout === "band" ? (
                <span
                  className="flex h-[22%] shrink-0 items-end justify-center pb-2.5 font-mono text-[8.5px] font-semibold tracking-wider"
                  style={{ background: style.accent, color: style.accentInk }}
                >
                  {platformCode(entry.platform)}
                </span>
              ) : (
                <span className="flex h-[30px] shrink-0 items-start justify-center">
                  <span className="rounded-[2px] border border-current/50 px-[3px] py-px font-mono text-[8.5px] font-semibold tracking-wider opacity-85">
                    {platformCode(entry.platform)}
                  </span>
                </span>
              )}
            </>
          )}

          <span className="spine-sheen pointer-events-none absolute inset-0" />
        </span>

        <span className="pointer-events-none absolute bottom-full left-1/2 z-30 mb-3 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-[3px] bg-paper px-2.5 py-1.5 text-left opacity-0 shadow-lg transition duration-150 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
          <span className="block font-serif text-[13px] leading-tight text-ink">{game.title}</span>
          <span className="block text-[10px] uppercase tracking-[0.14em] text-muted">
            {entry.rating ? `${entry.rating} / 5` : "Unrated"}
            {entry.hours ? ` · ${entry.hours}h` : ""}
          </span>
        </span>
      </button>
    </motion.div>
  );
}

function CaseFace({ appId, year, platform }: { appId: number; year: string; platform: Entry["platform"] }) {
  const cap = platformCap(platform);

  return (
    <>
      <Image src={steamCover(appId)} alt="" fill sizes="96px" className="scale-150 object-cover opacity-80 blur-[5px] saturate-150" />
      <span className="absolute inset-0 bg-[linear-gradient(180deg,rgb(0_0_0/0.35),rgb(0_0_0/0.2)_40%,rgb(0_0_0/0.25)_70%,rgb(0_0_0/0.6))]" />
      <span
        className="relative flex h-[11%] min-h-[22px] shrink-0 items-center justify-center font-mono text-[8.5px] font-bold tracking-wider"
        style={{ background: cap.background, color: cap.ink }}
      >
        {cap.label}
      </span>
      <span className="relative flex min-h-0 flex-1 items-center justify-center [container-type:size]">
        <Image
          src={steamLogo(appId)}
          alt=""
          width={640}
          height={360}
          sizes="320px"
          className="max-w-none shrink-0 rotate-90 object-contain drop-shadow-[0_1px_3px_rgb(0_0_0/0.75)]"
          style={{ width: "90cqh", height: "80cqw" }}
        />
      </span>
      <span className="relative flex h-[26px] shrink-0 items-center justify-center font-mono text-[8.5px] tracking-wider text-white/85">
        {year}
      </span>
    </>
  );
}
