import type { Metadata } from "next";
import { Suspense } from "react";
import { SpineLoader } from "@/components/library/loading";
import { MyLibrary } from "@/components/user/user-views";
import { getLibraryDefaults, loadWithRetry } from "@/lib/catalog";

export const metadata: Metadata = { title: "My library" };

async function Games() {
  return <MyLibrary defaults={await loadWithRetry(getLibraryDefaults)} />;
}

export default function UserLibraryPage() {
  return (
    <>
      <h1 className="wordmark text-[clamp(2.2rem,5.8vw,5rem)] uppercase leading-[0.9] tracking-[-0.04em]">
        My library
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
