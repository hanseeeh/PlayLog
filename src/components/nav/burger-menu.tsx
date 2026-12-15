'use client';

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { EASE } from "@/lib/motion";

export type MenuItem = { label: string; href?: string; onSelect?: () => void };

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

const ITEM =
  "wordmark group inline-flex items-center gap-4 text-left text-[clamp(1.75rem,min(5.2vw,8vh),4.5rem)] uppercase leading-[1.05] tracking-[-0.03em] text-mist transition-colors hover:text-lilac";

function ItemMark() {
  return (
    <span className="h-[0.12em] w-0 rounded-full bg-lilac transition-[width] duration-300 group-hover:w-[0.6em]" />
  );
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

export function BurgerMenu({
  home,
  items,
  note,
  open,
  onToggle,
}: {
  home: string;
  items: MenuItem[];
  note?: string;
  open: boolean;
  onToggle: (open: boolean) => void;
}) {
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onToggle(false);
    };
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onToggle]);

  const select = (item: MenuItem) => {
    item.onSelect?.();
    onToggle(false);
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-[60] flex items-center justify-between px-5 py-5 md:px-10 md:py-7">
        <Link href={home} onClick={() => onToggle(false)} className="flex items-center gap-2.5 md:gap-3">
          <Image src="/logo.png" alt="" width={44} height={44} priority className="h-8 w-8 md:h-10 md:w-10" />
          <span className="wordmark text-[20px] uppercase tracking-[-0.03em] md:text-[26px]">PlayLog</span>
        </Link>
        <button
          type="button"
          onClick={() => onToggle(!open)}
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

              <div className="relative mx-auto grid w-full max-w-[1440px] flex-1 content-center">
                {note && <p className="mb-8 max-w-full truncate text-[17px] font-semibold text-mist/75">{note}</p>}
                <nav aria-label="Main">
                  <ul className="flex flex-col gap-[clamp(0.75rem,3.2vh,2.25rem)]">
                    {items.map((item, index) => (
                      <li key={item.label} className="overflow-hidden">
                        <motion.div
                          initial={reduce ? false : { y: "110%", rotate: 4 }}
                          animate={{ y: 0, rotate: 0 }}
                          exit={reduce ? undefined : { y: "110%", transition: { duration: 0.25 } }}
                          transition={{ duration: 0.7, ease: EASE, delay: 0.4 + index * 0.07 }}
                          className="origin-bottom-left"
                        >
                          {item.href ? (
                            <Link href={item.href} onClick={() => select(item)} className={ITEM}>
                              <ItemMark />
                              {item.label}
                            </Link>
                          ) : (
                            <button type="button" onClick={() => select(item)} className={ITEM}>
                              <ItemMark />
                              {item.label}
                            </button>
                          )}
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
    </>
  );
}
