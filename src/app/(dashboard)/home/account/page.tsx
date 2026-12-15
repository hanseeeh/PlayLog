import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { AccountSettings } from "@/components/dashboard/account/account-settings";
import { SpineLoader } from "@/components/shared/library/loading";
import { getAccount } from "@/server/session";

export const metadata: Metadata = { title: "Account" };

async function Settings() {
  const account = await getAccount();
  if (!account) redirect("/login");
  return <AccountSettings {...account} />;
}

export default function AccountPage() {
  return (
    <>
      <h1 className="wordmark text-[clamp(2.2rem,5.8vw,5rem)] uppercase leading-[0.9] tracking-[-0.04em]">Account</h1>
      <Suspense
        fallback={
          <p role="status" className="mt-8 flex items-center gap-3 text-[16px] text-mist/70">
            <SpineLoader />
            Opening your account…
          </p>
        }
      >
        <Settings />
      </Suspense>
    </>
  );
}
