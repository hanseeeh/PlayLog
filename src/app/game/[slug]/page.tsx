import type { Metadata } from "next";
import { Suspense } from "react";
import { GameDetail } from "@/components/game/game-detail";
import { GameDetailSkeleton } from "@/components/game/game-detail-skeleton";
import { SiteHeader } from "@/components/site-header";
import { ENTRIES, findEntry } from "@/lib/mock/entries";

export function generateStaticParams() {
  return ENTRIES.map((entry) => ({ slug: entry.game.slug }));
}

export async function generateMetadata({ params }: PageProps<"/game/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const entry = findEntry(slug);
  return { title: entry?.game.title ?? "Not found" };
}

export default function GamePage({ params }: PageProps<"/game/[slug]">) {
  return (
    <>
      <SiteHeader label="Game Log" />
      <Suspense fallback={<GameDetailSkeleton />}>
        <GameDetail params={params} />
      </Suspense>
    </>
  );
}
