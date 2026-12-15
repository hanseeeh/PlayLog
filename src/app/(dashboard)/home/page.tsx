import type { Metadata } from "next";
import { Suspense } from "react";
import { SpineLoader } from "@/components/shared/library/loading";
import { MyShelf } from "@/components/dashboard/shelf/my-shelf";
import { AllGames } from "@/components/dashboard/user-views";
import { getLibraryDefaults, loadWithRetry } from "@/server/catalog";

export const metadata: Metadata = { title: "All games" };

async function Games() {
  return <AllGames defaults={await loadWithRetry(getLibraryDefaults)} />;
}

export default function UserHomePage() {
  return (
    <>
      <MyShelf />
      <h1 className="wordmark mt-20 text-[clamp(2.2rem,5.8vw,5rem)] uppercase leading-[0.9] tracking-[-0.04em]">
        All games
      </h1>
      <Suspense
        fallback={
          <p role="status" className="mt-8 flex items-center gap-3 text-[16px] text-mist/70">
            <SpineLoader />
            Loading games…
          </p>
        }
      >
        <Games />
      </Suspense>
    </>
  );
}
