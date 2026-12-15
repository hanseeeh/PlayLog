'use client';

import { useEffect, useRef, useState } from "react";
import { BurgerMenu } from "@/components/shared/nav/burger-menu";
import GooeyNav from "@/components/shared/nav/gooey-nav";
import { GOOEY, NAV_PILL } from "@/components/shared/nav/gooey-theme";
import { NAV_LINKS, SECTIONS } from "@/lib/site";

const LIBRARY_INDEX = SECTIONS.findIndex(({ id }) => id === "library");
const sectionLinks = (base: string) =>
  SECTIONS.map(({ label, id }) => ({ label, href: id === "library" ? "/library" : `${base}#${id}` }));
const HOME_LINKS = sectionLinks("");
const PAGE_LINKS = sectionLinks("/");

function useActiveSection(fixed?: number) {
  const [active, setActive] = useState(0);
  const lockUntil = useRef(0);

  useEffect(() => {
    if (fixed !== undefined) return;
    const elements = SECTIONS.map(({ id }) => document.getElementById(id));
    let frame = 0;
    const measure = () => {
      frame = 0;
      if (performance.now() < lockUntil.current) return;
      const line = window.innerHeight * 0.4;
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      let next = 0;
      elements.forEach((element, index) => {
        if (element && element.getBoundingClientRect().top <= line) next = index;
      });
      if (atBottom) next = elements.length - 1;
      setActive(next);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    const onScrollEnd = () => {
      lockUntil.current = 0;
      measure();
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    window.addEventListener("scrollend", onScrollEnd);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("scrollend", onScrollEnd);
    };
  }, [fixed]);

  const pick = (index: number) => {
    lockUntil.current = performance.now() + 1200;
    setActive(index);
  };

  return [fixed ?? active, pick] as const;
}

export function SiteNav({ page = "home" }: { page?: "home" | "library" }) {
  const [open, setOpen] = useState(false);
  const [active, pick] = useActiveSection(page === "library" ? LIBRARY_INDEX : undefined);
  return (
    <>
      <BurgerMenu
        home="/"
        open={open}
        onToggle={setOpen}
        items={NAV_LINKS.map((item, index) => ({
          ...item,
          onSelect: index < SECTIONS.length ? () => pick(index) : undefined,
        }))}
      />

      <nav
        aria-label="Sections"
        className={`fixed inset-x-0 bottom-4 z-50 flex justify-center px-3 transition-opacity duration-300 md:bottom-6 ${open ? "pointer-events-none opacity-0" : ""}`}
      >
        <div className={NAV_PILL}>
          <GooeyNav items={page === "home" ? HOME_LINKS : PAGE_LINKS} activeIndex={active} onChange={pick} {...GOOEY} />
        </div>
      </nav>
    </>
  );
}
