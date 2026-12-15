import { redirect } from "next/navigation";
import { Suspense, type ReactNode } from "react";
import { PageGlow } from "@/components/shared/backgrounds/hero-effects";
import { BackdropShapes } from "@/components/shared/backgrounds/backdrop-shapes";
import { SiteFooter } from "@/components/shared/site-footer";
import { LibraryProvider } from "@/components/shared/library/library-provider";
import { SpineLoader } from "@/components/shared/library/loading";
import { RawgCredit } from "@/components/shared/library/rawg-credit";
import { UserNav } from "@/components/dashboard/user-nav";
import { readLibrary } from "@/server/library-store";
import { getUser } from "@/server/session";

async function loadLibrary(userId: string) {
  try {
    return await readLibrary(userId);
  } catch (error) {
    console.error(error);
    return null;
  }
}

async function Account({ children }: { children: ReactNode }) {
  const user = await getUser();
  if (!user) redirect("/login");
  const entries = await loadLibrary(user.id);
  return (
    <>
      <UserNav name={user.name} />
      {entries ? (
        <LibraryProvider key={user.id} initial={entries}>
          {children}
        </LibraryProvider>
      ) : (
        <p role="alert" className="text-[18px]">
          Your library could not be opened. Refresh the page to try again.
        </p>
      )}
    </>
  );
}

export default function UserLayout({ children }: LayoutProps<"/home">) {
  return (
    <main className="relative flex-1 text-mist">
      <PageGlow />
      <div className="relative isolate z-10 overflow-hidden">
        <BackdropShapes />
        <div className="mx-auto min-h-svh max-w-[1440px] px-5 pb-24 pt-28 md:px-10 md:pt-36">
          <Suspense
            fallback={
              <p role="status" className="flex items-center gap-3 text-[16px] text-mist/70">
                <SpineLoader />
                Opening your library…
              </p>
            }
          >
            <Account>{children}</Account>
          </Suspense>
          <RawgCredit />
        </div>
        <SiteFooter signedIn />
      </div>
    </main>
  );
}
