"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import GooeyNav from "@/components/nav/gooey-nav";

const SECTIONS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Features", href: "#features" },
  { label: "Support", href: "#support" },
];

const MENU = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Features", href: "#features" },
  { label: "Support Us", href: "#support" },
  { label: "Login", href: "/login" },
];

const GOOEY = {
  theme: "dark" as const,
  color: "#0033ff",
  activeTextColor: "#ffffff",
  colors: ["#977dff", "#0033ff", "#f2e6ee"],
  frame: false,
};

const EASE = [0.22, 1, 0.36, 1] as const;

const PANELS = ["bg-lilac", "bg-cobalt", "bg-void"];

const MENU_SHAPES = [
  {
    className: "-left-24 -top-24 h-[340px] w-[340px] rounded-full border-2 border-lilac/25",
    rotate: 0,
    drift: "drift-a",
  },
  { className: "left-[38%] top-[9%] h-[180px] w-[46px] rounded-[8px] bg-cobalt/40", rotate: 16, drift: "drift-b" },
  { className: "left-[44%] top-[12%] h-[130px] w-[30px] rounded-[6px] bg-lilac/30", rotate: 24, drift: "drift-a" },
  {
    className: "right-[30%] top-[18%] hidden h-[42px] w-[42px] rounded-[6px] bg-lilac/50 md:block",
    rotate: 45,
    drift: "drift-b",
  },
  {
    className: "-bottom-40 left-[22%] h-[420px] w-[420px] rounded-full border border-cobalt/40",
    rotate: 0,
    drift: "drift-b",
  },
  { className: "bottom-[10%] left-[8%] h-[120px] w-[120px] rounded-full bg-indigo/80", rotate: 0, drift: "drift-a" },
  {
    className: "bottom-[14%] right-[34%] hidden h-[260px] w-[64px] rounded-[10px] bg-lilac/30 md:block",
    rotate: -14,
    drift: "drift-a",
  },
  {
    className: "-right-20 bottom-[-6%] h-[300px] w-[300px] rounded-full border-2 border-lilac/20",
    rotate: 0,
    drift: "drift-b",
  },
  { className: "right-[12%] top-[8%] h-[24px] w-[24px] rounded-[4px] bg-cobalt/70", rotate: 45, drift: "drift-a" },
];

function useActiveSection() {
  const [active, setActive] = useState(0);
  const lockUntil = useRef(0);

  useEffect(() => {
    const ids = SECTIONS.map((section) => section.href.slice(1));
    let frame = 0;
    const measure = () => {
      frame = 0;
      if (performance.now() < lockUntil.current) return;
      const line = window.innerHeight * 0.4;
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      let next = 0;
      ids.forEach((id, index) => {
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top <= line) next = index;
      });
      if (atBottom) next = ids.length - 1;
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
  }, []);

  const pick = (index: number) => {
    lockUntil.current = performance.now() + 1200;
    setActive(index);
  };

  return [active, pick] as const;
}

function BurgerIcon({ open }: { open: boolean }) {
  return (
    <span className="relative block h-4 w-7" aria-hidden="true">
      <span
        className={`absolute right-0 h-[2px] rounded-full bg-mist transition-all duration-300 ${open ? "top-[7px] w-7 rotate-45" : "top-0 w-7"}`}
      />
      <span
        className={`absolute right-0 top-[7px] h-[2px] rounded-full bg-mist transition-all duration-300 ${open ? "w-0 opacity-0" : "w-5"}`}
      />
      <span
        className={`absolute right-0 h-[2px] rounded-full bg-mist transition-all duration-300 ${open ? "top-[7px] w-7 -rotate-45" : "top-[14px] w-6"}`}
      />
    </span>
  );
}

export function SiteNav() {
  const [open, setOpen] = useState(false);
  const [active, pick] = useActiveSection();
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-[60] flex items-center justify-between px-5 py-5 md:px-10 md:py-7">
        <Link href="/" onClick={() => setOpen(false)} className="flex items-center gap-2.5 md:gap-3">
          <Image src="/logo.png" alt="" width={44} height={44} priority className="h-8 w-8 md:h-10 md:w-10" />
          <span className="wordmark text-[20px] uppercase tracking-[-0.03em] md:text-[26px]">PlayLog</span>
        </Link>
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="site-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="-mr-2 rounded-full p-2 focus-visible:outline-2 focus-visible:outline-lilac"
        >
          <BurgerIcon open={open} />
        </button>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            key="menu"
            id="site-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-[55] overflow-hidden"
            initial={reduce ? { opacity: 0 } : false}
            animate={{ opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 1, transition: { duration: 0.7 } }}
          >
            {PANELS.map((panel, index) => (
              <motion.div
                key={panel}
                aria-hidden="true"
                className={`absolute inset-0 ${panel}`}
                initial={reduce ? false : { clipPath: "circle(0% at 100% 0%)" }}
                animate={{
                  clipPath: "circle(150% at 100% 0%)",
                  transition: { duration: 0.75, ease: EASE, delay: index * 0.1 },
                }}
                exit={
                  reduce
                    ? undefined
                    : {
                        clipPath: "circle(0% at 100% 0%)",
                        transition: { duration: 0.55, ease: EASE, delay: (PANELS.length - 1 - index) * 0.08 },
                      }
                }
              />
            ))}

            <motion.div
              className="relative flex h-full flex-col overflow-hidden px-5 pb-10 pt-28 md:px-10 md:pt-32"
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: 0.3, duration: 0.3 } }}
              exit={{ opacity: 0, transition: { duration: 0.2 } }}
            >
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute -right-[6%] top-1/2 w-[min(55vw,460px)] -translate-y-1/2 md:right-[4%]"
                initial={reduce ? false : { rotate: -30, scale: 0.6, opacity: 0 }}
                animate={{ rotate: -8, scale: 1, opacity: 0.08 }}
                transition={{ duration: 1, ease: EASE, delay: 0.35 }}
              >
                <Image src="/logo.png" alt="" width={512} height={512} className="w-full" />
              </motion.div>

              {MENU_SHAPES.map((shape, index) => (
                <motion.div
                  key={index}
                  aria-hidden="true"
                  className={`pointer-events-none absolute ${shape.className} ${shape.drift}`}
                  initial={reduce ? false : { scale: 0, opacity: 0, rotate: shape.rotate - 40 }}
                  animate={{ scale: 1, opacity: 1, rotate: shape.rotate }}
                  transition={{ type: "spring", stiffness: 140, damping: 16, delay: 0.4 + index * 0.05 }}
                />
              ))}

              <div className="relative mx-auto grid w-full max-w-[1440px] flex-1 content-center ">
                <nav aria-label="Main">
                  <ul className="flex flex-col gap-[clamp(0.75rem,3.2vh,2.25rem)]">
                    {MENU.map((item, index) => (
                      <li key={item.label} className="overflow-hidden">
                        <motion.div
                          initial={reduce ? false : { y: "110%", rotate: 4 }}
                          animate={{ y: 0, rotate: 0 }}
                          exit={reduce ? undefined : { y: "110%", transition: { duration: 0.25 } }}
                          transition={{ duration: 0.7, ease: EASE, delay: 0.4 + index * 0.07 }}
                          className="origin-bottom-left"
                        >
                          <Link
                            href={item.href}
                            onClick={() => {
                              const index = SECTIONS.findIndex((section) => section.href === item.href);
                              if (index >= 0) pick(index);
                              setOpen(false);
                            }}
                            className="wordmark group inline-flex items-center gap-4 text-[clamp(1.75rem,min(5.2vw,8vh),4.5rem)] uppercase leading-[1.05] tracking-[-0.03em] text-mist transition-colors hover:text-lilac"
                          >
                            <span className="h-[0.12em] w-0 rounded-full bg-lilac transition-[width] duration-300 group-hover:w-[0.6em]" />
                            {item.label}
                          </Link>
                        </motion.div>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <nav
        aria-label="Sections"
        className={`fixed inset-x-0 bottom-4 z-50 flex justify-center px-3 transition-opacity duration-300 md:bottom-6 ${open ? "pointer-events-none opacity-0" : ""}`}
      >
        <div className="rounded-full border border-mist/10 bg-void/60 p-1.5 shadow-[0_18px_40px_-18px_rgb(0_0_0/0.9)] backdrop-blur-xl">
          <div className="hidden md:block">
            <GooeyNav
              items={SECTIONS}
              activeIndex={active}
              onChange={pick}
              size="lg"
              style={
                {
                  "--gn-ink": "#ffffff",
                  "--gn-muted": "rgb(255 255 255 / 0.82)",
                  "--gn-font": "15px",
                  "--gn-x": "20px",
                  "--gn-y": "10px",
                  "--gn-gap": "6px",
                } as CSSProperties
              }
              {...GOOEY}
            />
          </div>
          <div className="md:hidden">
            <GooeyNav
              items={SECTIONS}
              activeIndex={active}
              onChange={pick}
              size="sm"
              style={
                {
                  "--gn-ink": "#ffffff",
                  "--gn-muted": "rgb(255 255 255 / 0.82)",
                  "--gn-font": "13px",
                  "--gn-x": "12px",
                  "--gn-y": "8px",
                  "--gn-gap": "2px",
                } as CSSProperties
              }
              {...GOOEY}
            />
          </div>
        </div>
      </nav>
    </>
  );
}
