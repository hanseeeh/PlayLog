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
import { AccountUnavailable, getUser } from "@/server/session";

async function loadUser() {
  try {
    return { user: await getUser() };
  } catch (error) {
    if (error instanceof AccountUnavailable) return null;
    throw error;
  }
}

async function loadLibrary(userId: string) {
  try {
    return await readLibrary(userId);
  } catch (error) {
    console.error(error);
    return null;
  }
}

async function Account({ children }: { children: ReactNode }) {
  const account = await loadUser();
  if (!account) {
    return (
      <div role="alert" className="max-w-[52ch] py-16">
        <h1 className="text-[28px] font-bold tracking-[-0.01em]">PlayLog can&apos;t reach your account</h1>
        <p className="mt-3 text-[17px] leading-[1.6] text-mist/75">
          You are still logged in and your library is safe. Check your connection or try another network, then refresh
          this page.
        </p>
      </div>
    );
  }
  const { user } = account;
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
