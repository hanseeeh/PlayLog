import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { PageGlow } from "@/components/shared/backgrounds/hero-effects";
import { BackdropShapes } from "@/components/shared/backgrounds/backdrop-shapes";
import { LoginFromUrl, LoginScreen } from "@/components/public/login/login-screen";
import { PROVIDERS } from "@/lib/account";

export const metadata: Metadata = {
  title: "Log in",
  description: "Log in to PlayLog or start a new shelf.",
};

const providers = PROVIDERS.filter(({ id }) => {
  const prefix = id.toUpperCase();
  return process.env[`${prefix}_CLIENT_ID`] && process.env[`${prefix}_CLIENT_SECRET`];
});

export default function LoginPage() {
  return (
    <main className="relative flex-1 text-mist">
      <PageGlow />
      <div className="relative isolate z-10 flex min-h-svh flex-col overflow-hidden">
        <BackdropShapes />
        <header className="flex items-center justify-between gap-4 px-5 py-5 md:px-10 md:py-7">
          <Link href="/" className="flex items-center gap-2.5 md:gap-3">
            <Image src="/logo.png" alt="" width={44} height={44} priority className="h-8 w-8 md:h-10 md:w-10" />
            <span className="wordmark text-[20px] uppercase tracking-[-0.03em] md:text-[26px]">PlayLog</span>
          </Link>
          <Link
            href="/library"
            className="py-2 text-[15px] font-semibold text-mist/80 transition-colors hover:text-lilac"
          >
            Browse games
          </Link>
        </header>
        <Suspense fallback={<LoginScreen providers={providers} />}>
          <LoginFromUrl providers={providers} />
        </Suspense>
      </div>
    </main>
  );
}
