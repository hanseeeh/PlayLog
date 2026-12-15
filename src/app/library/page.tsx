import type { Metadata } from "next";
import { Suspense } from "react";
import { PageGlow } from "@/components/backgrounds/hero-effects";
import { BackdropShapes } from "@/components/home/backdrop-shapes";
import { SiteFooter } from "@/components/home/site-footer";
import { SpineLoader } from "@/components/library/loading";
import { Library, LibraryView } from "@/components/library/library-view";
import { SiteNav } from "@/components/nav/site-nav";
import { getLibraryDefaults, loadWithRetry } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "All games",
  description: "Browse new releases and popular games, then add the ones you own to your library.",
};

async function LibraryContent() {
  const defaults = await loadWithRetry(getLibraryDefaults);
  return (
    <Suspense fallback={<Library defaults={defaults} />}>
      <LibraryView defaults={defaults} />
    </Suspense>
  );
}

export default function LibraryPage() {
  return (
    <main className="relative flex-1 text-mist">
      <PageGlow />
      <SiteNav page="library" />
      <div className="relative isolate z-10 overflow-hidden">
        <BackdropShapes />
        <div className="mx-auto min-h-svh max-w-[1440px] px-5 pb-24 pt-32 md:px-10 md:pt-44">
          <h1 className="wordmark text-[clamp(2.4rem,7vw,6rem)] uppercase leading-[0.9] tracking-[-0.04em]">
            All games
          </h1>
          <Suspense
            fallback={
              <p role="status" className="mt-10 flex items-center gap-3 text-[16px] text-mist/70">
                <SpineLoader />
                Loading library…
              </p>
            }
          >
            <LibraryContent />
          </Suspense>
          <p className="mt-14 text-[14px] text-mist/60">
            Game data and images from{" "}
            <a
              href="https://rawg.io"
              target="_blank"
              rel="noopener"
              className="font-semibold text-mist underline underline-offset-4 hover:text-lilac"
            >
              RAWG
            </a>
          </p>
        </div>
        <SiteFooter />
      </div>
    </main>
  );
}
