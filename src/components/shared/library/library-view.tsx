'use client';

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { FindGames, type InitialQuery } from "@/components/shared/library/find-games";
import { MyGames } from "@/components/shared/library/my-games";
import { Pill } from "@/components/shared/library/pill";
import type { LibraryDefaults } from "@/lib/games";
import { BUTTON } from "@/lib/site";

export function Library({ initial = {}, defaults }: { initial?: InitialQuery; defaults: LibraryDefaults | null }) {
  const [finding, setFinding] = useState(true);

  return (
    <>
      <div className="mt-10 flex gap-2">
        <Pill active={finding} onClick={() => setFinding(true)}>
          Find games
        </Pill>
        <Pill active={!finding} onClick={() => setFinding(false)}>
          My games
        </Pill>
      </div>
      {finding ? (
        <FindGames initial={initial} defaults={defaults} />
      ) : (
        <MyGames
          defaults={defaults}
          findGames={
            <button type="button" onClick={() => setFinding(true)} className={BUTTON.primary}>
              Find games
            </button>
          }
        />
      )}
    </>
  );
}

export function LibraryView({ defaults }: { defaults: LibraryDefaults | null }) {
  const params = useSearchParams();
  return <Library initial={Object.fromEntries(params)} defaults={defaults} />;
}
