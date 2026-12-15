'use client';

import { useInView } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { COVER_BOX } from "@/components/shared/library/shelf";
import type { Game } from "@/lib/games";
import { getJson } from "@/lib/get-json";

const SHELF_SIZES = "(min-width: 1280px) 220px, (min-width: 1024px) 24vw, (min-width: 640px) 32vw, 46vw";

export function Cover({ game, sizes = SHELF_SIZES }: { game: Game; sizes?: string }) {
  const known = game.cover !== undefined;
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { once: true, margin: "200px" });
  const [src, setSrc] = useState<string | null>(known ? (game.cover ?? game.image) : null);
  const [loaded, setLoaded] = useState(known && !src);

  useEffect(() => {
    if (known || !visible) return;
    const controller = new AbortController();
    getJson<{ url: string | null }>(
      `/api/covers/${game.id}?${new URLSearchParams({ name: game.title.slice(0, 300) })}`,
      controller.signal,
    )
      .then(({ url }) => {
        setSrc(url ?? game.image);
        if (!url && !game.image) setLoaded(true);
      })
      .catch(() => {
        if (controller.signal.aborted) return;
        setSrc(game.image);
        if (!game.image) setLoaded(true);
      });
    return () => controller.abort();
  }, [known, visible, game.id, game.title, game.image]);

  return (
    <div ref={ref} className={`${COVER_BOX} ${loaded ? "bg-indigo" : "skeleton"}`}>
      {loaded && !src && (
        <span className="absolute inset-0 grid place-items-center p-4 text-center text-[17px] font-bold leading-[1.2] text-mist/85">
          {game.title}
        </span>
      )}
      {src && (
        <Image
          src={src}
          alt=""
          fill
          sizes={sizes}
          onLoad={() => setLoaded(true)}
          onError={() => {
            if (src !== game.image) setSrc(game.image);
            else setSrc(null);
            if (src === game.image || !game.image) setLoaded(true);
          }}
          className={`object-cover transition-opacity duration-500 ${known || loaded ? "opacity-100" : "opacity-0"}`}
        />
      )}
    </div>
  );
}
