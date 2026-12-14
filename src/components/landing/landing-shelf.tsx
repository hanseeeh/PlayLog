import { CaseFace, GeneratedFace } from "@/components/shelf/spine-faces";
import { buildSpine } from "@/lib/spine";
import type { Entry } from "@/lib/types";

export function ShelfSpine({ entry, lean = false }: { entry: Entry; lean?: boolean }) {
  const { game } = entry;
  const title = game.spineTitle ?? game.title;
  const year = game.releaseDate.slice(0, 4);
  const style = buildSpine({ slug: game.slug, title, palette: game.palette, rating: entry.rating, hours: entry.hours });
  const height = `calc(var(--shelf-h) * ${style.heightRatio})`;

  return (
    <div
      className="relative shrink-0"
      style={{
        width: style.width,
        height,
        marginRight: lean ? `calc(var(--shelf-h) * ${style.heightRatio} * 0.14)` : undefined,
      }}
    >
      <div
        className="absolute inset-0 flex origin-bottom-right flex-col overflow-hidden rounded-[2px] shadow-[inset_0_0_0_1px_rgb(0_0_0/0.15),6px_2px_12px_-4px_rgb(0_0_0/0.55)]"
        style={{ background: style.base, color: style.ink, transform: lean ? "rotate(8deg)" : undefined }}
      >
        {game.steamAppId ? (
          <CaseFace appId={game.steamAppId} year={year} platform={entry.platform} />
        ) : (
          <GeneratedFace title={title} year={year} platform={entry.platform} style={style} />
        )}
        <span className="spine-sheen pointer-events-none absolute inset-0" />
      </div>
    </div>
  );
}

export function LandingShelf({ entries, height }: { entries: Entry[]; height: string }) {
  return (
    <div style={{ ["--shelf-h" as string]: height }}>
      <div className="flex items-end justify-center gap-[3px] overflow-hidden px-4">
        {entries.map((entry, index) => (
          <ShelfSpine key={entry.id} entry={entry} lean={index === 5 || index === entries.length - 1} />
        ))}
      </div>
      <div className="shelf-edge h-4 rounded-[2px]" />
    </div>
  );
}
