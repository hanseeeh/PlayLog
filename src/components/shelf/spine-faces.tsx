"use client";

import Image from "next/image";
import { useLayoutEffect, useRef } from "react";
import { platformCap, platformCode, SPINE_FONTS, type SpineStyle } from "@/lib/spine";
import { steamCover, steamLogo } from "@/lib/steam";
import type { Platform } from "@/lib/types";

export function GeneratedFace({
  title,
  year,
  platform,
  style,
}: {
  title: string;
  year: string;
  platform: Platform | null;
  style: SpineStyle;
}) {
  const font = SPINE_FONTS[style.font];
  const titleRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const el = titleRef.current;
    if (!el) return;
    const fit = () => {
      let size = Math.min(style.width * 0.56, 34);
      el.style.fontSize = `${size}px`;
      for (let i = 0; i < 8 && el.scrollHeight > el.clientHeight + 1 && size > 9; i++) {
        size = Math.max(9, size * (el.clientHeight / el.scrollHeight) * 0.97);
        el.style.fontSize = `${size}px`;
      }
    };
    fit();
    document.fonts.ready.then(fit);
  }, [style.width]);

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
          {platformCode(platform)}
        </span>
      ) : (
        <span className="flex h-[30px] shrink-0 items-start justify-center">
          <span className="rounded-[2px] border border-current/50 px-[3px] py-px font-mono text-[8.5px] font-semibold tracking-wider opacity-85">
            {platformCode(platform)}
          </span>
        </span>
      )}
    </>
  );
}

export function CaseFace({ appId, year, platform }: { appId: number; year: string; platform: Platform | null }) {
  const cap = platformCap(platform);

  return (
    <>
      <Image
        src={steamCover(appId)}
        alt=""
        fill
        sizes="96px"
        loading="eager"
        className="scale-150 object-cover opacity-80 blur-[5px] saturate-150"
      />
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
          loading="eager"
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
