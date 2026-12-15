'use client';

import { usePathname } from "next/navigation";
import { useState } from "react";
import { BurgerMenu } from "@/components/shared/nav/burger-menu";
import GooeyNav from "@/components/shared/nav/gooey-nav";
import { GOOEY, NAV_PILL } from "@/components/shared/nav/gooey-theme";
import { authClient } from "@/lib/auth-client";
import { openPage } from "@/lib/open-page";
import { USER_LINKS } from "@/lib/site";

export function UserNav({ name }: { name: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [failed, setFailed] = useState(false);

  const logOut = async () => {
    setFailed(false);
    const result = await authClient.signOut().catch(() => null);
    if (result && !result.error) openPage("/");
    else setFailed(true);
  };

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-30 h-28 bg-linear-to-b from-void from-60% to-transparent"
      />
      <BurgerMenu
        home="/home"
        open={open}
        onToggle={setOpen}
        note={`Logged in as ${name}`}
        items={[...USER_LINKS, { label: "Log out", onSelect: logOut }]}
      />
      {failed && (
        <p
          role="alert"
          className="fixed inset-x-4 top-24 z-50 mx-auto max-w-[520px] rounded-[18px] bg-mist px-5 py-4 text-[15px] font-semibold text-void"
        >
          You are still logged in. Check your connection, then log out again.
        </p>
      )}
      <nav
        aria-label="Main"
        className={`fixed inset-x-0 bottom-4 z-50 flex justify-center px-3 transition-opacity duration-300 md:bottom-6 ${open ? "pointer-events-none opacity-0" : ""}`}
      >
        <div className={NAV_PILL}>
          <GooeyNav
            items={USER_LINKS}
            activeIndex={Math.max(
              0,
              USER_LINKS.findIndex(({ href }) => href === pathname),
            )}
            {...GOOEY}
          />
        </div>
      </nav>
    </>
  );
}
