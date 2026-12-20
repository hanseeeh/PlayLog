'use client';

import Link from "next/link";
import type { ReactNode } from "react";
import { Cover } from "@/components/shared/library/cover";
import { useLibrary } from "@/components/shared/library/library-provider";
import { ShelfItem } from "@/components/shared/library/shelf";
import type { Game } from "@/lib/games";

export function ShelfGame({ game, className, children }: { game: Game; className?: string; children: ReactNode }) {
  const { signedIn } = useLibrary();
  const href = `/home/game/${game.slug}`;
  return (
    <ShelfItem
      cover={
        signedIn ? (
          <Link href={href} tabIndex={-1} aria-hidden="true">
            <Cover game={game} />
          </Link>
        ) : (
          <Cover game={game} />
        )
      }
      className={className}
    >
      <h3 className="text-[16px] font-bold leading-[1.25]">
        {signedIn ? (
          <Link href={href} className="transition-colors hover:text-lilac">
            {game.title}
          </Link>
        ) : (
          game.title
        )}
      </h3>
      <p className="mt-1.5 line-clamp-2 text-[14px] leading-[1.5] text-mist/65">
        {[game.released?.slice(0, 4), game.platforms.map((platform) => platform.name).join(", ")]
          .filter(Boolean)
          .join(", ")}
      </p>
      <div className="mt-auto pt-4">{children}</div>
    </ShelfItem>
  );
}

export function FoundGame({ game, owned, className }: { game: Game; owned: boolean; className?: string }) {
  const { add } = useLibrary();
  return (
    <ShelfGame game={game} className={className}>
      <button
        type="button"
        disabled={owned}
        onClick={() => add(game)}
        className="h-11 w-full rounded-full bg-mist text-[15px] font-semibold text-void transition-colors hover:bg-lilac disabled:bg-mist/10 disabled:text-mist/60"
      >
        {owned ? "In your library" : "Add to library"}
      </button>
    </ShelfGame>
  );
}
