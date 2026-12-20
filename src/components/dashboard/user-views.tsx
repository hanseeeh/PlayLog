'use client';

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { FindGames } from "@/components/shared/library/find-games";
import { MyGames } from "@/components/shared/library/my-games";
import { STATUSES, type LibraryDefaults } from "@/lib/games";
import { BUTTON } from "@/lib/site";

export function AllGames({ defaults }: { defaults: LibraryDefaults | null }) {
  const params = useSearchParams();
  return <FindGames initial={Object.fromEntries(params)} defaults={defaults} />;
}

export function MyLibrary({ defaults }: { defaults: LibraryDefaults | null }) {
  const requested = useSearchParams().get("status");
  const status = STATUSES.find((option) => option === requested) ?? "";
  return (
    <MyGames
      key={status}
      defaults={defaults}
      initialStatus={status}
      findGames={
        <Link href="/home" className={BUTTON.primary}>
          Find games
        </Link>
      }
    />
  );
}
