import Image from "next/image";
import { buildSpine, SPINE_FONTS } from "@/lib/spine";
import type { Game } from "@/lib/types";

export function GameCover({
  game,
  sizes = "320px",
  className = "",
  eager = false,
}: {
  game: Game;
  sizes?: string;
  className?: string;
  eager?: boolean;
}) {
  const style = buildSpine({ slug: game.slug, title: game.title, palette: game.palette, rating: null, hours: null });
  const font = SPINE_FONTS[style.font];
  const year = game.releaseDate.slice(0, 4);
  const titleStyle = {
    fontFamily: font.family,
    fontWeight: font.weight,
    letterSpacing: font.tracking,
    textTransform: font.uppercase ? ("uppercase" as const) : ("none" as const),
  };

  return (
    <div
      className={`@container relative aspect-[2/3] overflow-hidden rounded-[2px] ${className}`}
      style={{ background: style.base, color: style.ink }}
    >
      {game.coverUrl ? (
        <Image
          src={game.coverUrl}
          alt={`${game.title} cover`}
          fill
          sizes={sizes}
          loading={eager ? "eager" : "lazy"}
          className="object-cover"
        />
      ) : (
        <div className="absolute inset-0 flex flex-col" aria-label={`${game.title} cover`} role="img">
          {style.layout === "label" && (
            <div className="flex flex-1 items-center justify-center p-[12cqw]">
              <div
                className="w-full px-[6cqw] py-[7cqw] text-center"
                style={{ background: style.label, color: style.labelInk }}
              >
                <p className="text-[9cqw] leading-[0.95]" style={titleStyle}>
                  {game.title}
                </p>
                <div className="mx-auto my-[4cqw] h-px w-1/3 bg-current opacity-40" />
                <p className="font-mono text-[3.6cqw] uppercase tracking-[0.12em]">{game.developer}</p>
                <p className="mt-[1.5cqw] font-mono text-[3.2cqw] opacity-60">{year}</p>
              </div>
            </div>
          )}

          {style.layout === "band" && (
            <>
              <div className="flex flex-1 flex-col justify-end p-[8cqw]">
                <p className="font-mono text-[3.6cqw] uppercase tracking-[0.14em] opacity-80">{year}</p>
                <p className="mt-[2cqw] text-[12cqw] leading-[0.92]" style={titleStyle}>
                  {game.title}
                </p>
              </div>
              <div
                className="flex h-[30%] items-end px-[8cqw] pb-[7cqw] font-mono text-[3.8cqw] uppercase tracking-[0.14em]"
                style={{ background: style.accent, color: style.accentInk }}
              >
                {game.developer}
              </div>
            </>
          )}

          {style.layout === "split" && (
            <>
              <div
                className="flex h-[38%] items-start justify-between p-[8cqw] font-mono text-[3.6cqw] uppercase tracking-[0.14em]"
                style={{ background: style.shade, color: style.shadeInk }}
              >
                <span>{game.developer}</span>
                <span>{year}</span>
              </div>
              <div className="flex flex-1 items-end p-[8cqw]">
                <p className="text-[12cqw] leading-[0.92]" style={titleStyle}>
                  {game.title}
                </p>
              </div>
            </>
          )}

          {style.layout === "stripes" && (
            <>
              <div className="flex flex-col gap-[2.2cqw] px-[8cqw] pt-[10cqw]">
                {[0, 1, 2].map((i) => (
                  <span key={i} className="block h-[2.4cqw]" style={{ background: style.accent }} />
                ))}
              </div>
              <div className="flex flex-1 flex-col justify-center px-[8cqw]">
                <p className="text-[12cqw] leading-[0.92]" style={titleStyle}>
                  {game.title}
                </p>
              </div>
              <div className="flex justify-between px-[8cqw] pb-[8cqw] font-mono text-[3.6cqw] uppercase tracking-[0.14em] opacity-80">
                <span>{game.developer}</span>
                <span>{year}</span>
              </div>
            </>
          )}

          {style.layout === "plain" && (
            <>
              <div className="flex justify-between p-[8cqw] font-mono text-[3.6cqw] uppercase tracking-[0.14em] opacity-80">
                <span>{game.developer}</span>
                <span>{year}</span>
              </div>
              <div className="flex flex-1 items-end p-[8cqw]">
                <p className="text-[14cqw] leading-[0.9]" style={titleStyle}>
                  {game.title}
                </p>
              </div>
            </>
          )}
        </div>
      )}
      <span className="cover-sheen pointer-events-none absolute inset-0" />
    </div>
  );
}
