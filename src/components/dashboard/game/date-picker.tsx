'use client';

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { addDays, addMonths, formatDay, monthDays, today } from "@/lib/dates";

type View = "days" | "months" | "years";

const WEEKDAYS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];
const YEARS_SHOWN = 12;
const STEP: Record<View, number> = { days: 1, months: 12, years: 12 * YEARS_SHOWN };
const COLUMNS: Record<View, number> = { days: 7, months: 3, years: 3 };
const UNIT: Record<View, string> = { days: "month", months: "year", years: "years" };
const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lilac";

function Arrow({ label, flip, onClick }: { label: string; flip?: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={`grid h-10 w-10 place-items-center rounded-full text-lilac transition-colors hover:bg-mist/10 hover:text-mist ${FOCUS}`}
    >
      <svg viewBox="0 0 12 12" aria-hidden="true" className={`h-3.5 w-3.5 ${flip ? "rotate-180" : ""}`}>
        <path d="M7.5 2l-4 4 4 4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </button>
  );
}

export function DatePicker({
  label,
  value,
  min,
  max,
  onChange,
}: {
  label: string;
  value: string | null;
  min?: string | null;
  max?: string | null;
  onChange: (value: string | null) => void;
}) {
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const moveFocus = useRef(false);
  const [open, setOpen] = useState(false);
  const [view, setView] = useState<View>("days");
  const [active, setActive] = useState("2026-01-01");
  const [now, setNow] = useState("");

  const year = Number(active.slice(0, 4));
  const firstYear = year - (year % YEARS_SHOWN);
  const blocked = (from: string, to: string) => Boolean((min && to < min) || (max && from > max));

  const clamp = (day: string) => (max && day > max ? max : min && day < min ? min : day);

  useEffect(() => {
    if (!open) return;
    const onOutside = (event: Event) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onOutside);
    document.addEventListener("focusin", onOutside);
    return () => {
      document.removeEventListener("pointerdown", onOutside);
      document.removeEventListener("focusin", onOutside);
    };
  }, [open]);

  useEffect(() => {
    if (!open || !moveFocus.current) return;
    moveFocus.current = false;
    root.current?.querySelector<HTMLElement>("[data-active]")?.focus();
  }, [open, view, active]);

  const show = () => {
    const current = today();
    const start = value ?? clamp(current);
    setNow(current);
    setActive(start);
    setView("days");
    moveFocus.current = true;
    setOpen(true);
  };

  const close = () => {
    setOpen(false);
    trigger.current?.focus();
  };

  const choose = (day: string | null) => {
    onChange(day);
    close();
  };

  const zoom = (next: View, day = active) => {
    moveFocus.current = true;
    setActive(clamp(day));
    setView(next);
  };

  const move = (day: string) => setActive(clamp(day));

  const onKeyDown = (event: KeyboardEvent) => {
    const columns = COLUMNS[view];
    const moves: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -columns, ArrowDown: columns };
    const pages: Record<string, number> = { PageUp: -1, PageDown: 1 };
    const { key } = event;
    if (!(key in moves) && !(key in pages)) return;
    event.preventDefault();
    moveFocus.current = true;
    if (key in pages) move(addMonths(active, pages[key] * STEP[view]));
    else if (view === "days") move(addDays(active, moves[key]));
    else move(addMonths(active, moves[key] * (view === "months" ? 1 : 12)));
  };

  const titles: Record<View, string> = {
    days: formatDay(active, { month: "long", year: "numeric" }),
    months: String(year),
    years: `${firstYear} to ${firstYear + YEARS_SHOWN - 1}`,
  };

  const cell = (selected: boolean, current: boolean, muted: boolean) =>
    `grid place-items-center text-[15px] transition-colors disabled:pointer-events-none disabled:opacity-25 ${FOCUS} ${
      selected
        ? "bg-lilac font-bold text-void"
        : `${current ? "font-bold text-lilac ring-2 ring-inset ring-lilac/60" : muted ? "text-mist/45" : "text-mist"} hover:bg-cobalt hover:text-white`
    }`;

  const larger =
    view === "months"
      ? Array.from({ length: 12 }, (_, month) => {
          const key = `${active.slice(0, 4)}-${String(month + 1).padStart(2, "0")}`;
          return {
            key,
            text: formatDay(`${key}-01`, { month: "short" }),
            day: addMonths(active, month + 1 - Number(active.slice(5, 7))),
          };
        })
      : Array.from({ length: YEARS_SHOWN }, (_, index) => {
          const key = String(firstYear + index);
          return { key, text: key, day: addMonths(active, (firstYear + index - year) * 12) };
        });

  return (
    <div
      ref={root}
      className="relative"
      onKeyDown={(event) => {
        if (event.key !== "Escape" || !open) return;
        event.stopPropagation();
        close();
      }}
    >
      <p id={`${id}-label`} className="mb-2 text-[15px] font-semibold">
        {label}
      </p>
      <button
        ref={trigger}
        id={`${id}-value`}
        type="button"
        aria-labelledby={`${id}-label ${id}-value`}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => (open ? close() : show())}
        className={`flex h-12 w-full items-center justify-between gap-3 rounded-full px-5 text-left text-[16px] ring-1 transition-colors focus-visible:outline-2 focus-visible:outline-lilac ${open ? "bg-mist/[0.12] ring-lilac" : "bg-mist/[0.07] ring-mist/15 hover:bg-mist/[0.12]"} ${value ? "text-mist" : "text-mist/60"}`}
      >
        {value ? formatDay(value, { day: "numeric", month: "short", year: "numeric" }) : "Pick a date"}
        <svg viewBox="0 0 16 16" aria-hidden="true" className="h-4 w-4 shrink-0 text-lilac">
          <path
            d="M2 5.5A2.5 2.5 0 014.5 3h7A2.5 2.5 0 0114 5.5v6a2.5 2.5 0 01-2.5 2.5h-7A2.5 2.5 0 012 11.5zM2 7h12M5 1.5v3M11 1.5v3"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      </button>

      {open && (
        <div
          role="dialog"
          aria-label={`${label} date`}
          className="absolute left-0 top-full z-30 mt-2 w-[20rem] max-w-[calc(100vw-5rem)] rounded-[24px] bg-void p-4 shadow-[0_24px_50px_-12px_rgb(0_0_0/0.9)] ring-1 ring-mist/20 transition-[opacity,translate] duration-200 starting:-translate-y-1 starting:opacity-0"
        >
          <div className="flex items-center justify-between">
            <Arrow label={`Previous ${UNIT[view]}`} onClick={() => setActive(addMonths(active, -STEP[view]))} />
            <button
              type="button"
              disabled={view === "years"}
              onClick={() => zoom(view === "days" ? "months" : "years")}
              className={`rounded-full px-4 py-2 text-[17px] font-bold transition-colors enabled:hover:bg-mist/10 ${FOCUS}`}
            >
              <span aria-live="polite">{titles[view]}</span>
            </button>
            <Arrow label={`Next ${UNIT[view]}`} flip onClick={() => setActive(addMonths(active, STEP[view]))} />
          </div>

          {view === "days" ? (
            <div onKeyDown={onKeyDown} className="mt-3 grid grid-cols-7 gap-0.5">
              {WEEKDAYS.map((weekday) => (
                <span
                  key={weekday}
                  aria-hidden="true"
                  className="grid h-8 place-items-center text-[14px] font-semibold text-mist/60"
                >
                  {weekday}
                </span>
              ))}
              {monthDays(active).map((day) => (
                <button
                  key={day}
                  type="button"
                  data-active={day === active || undefined}
                  tabIndex={day === active ? 0 : -1}
                  aria-label={formatDay(day, { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
                  aria-pressed={day === value}
                  aria-current={day === now ? "date" : undefined}
                  disabled={blocked(day, day)}
                  onClick={() => choose(day)}
                  className={`h-10 rounded-[10px] ${cell(day === value, day === now, day.slice(0, 7) !== active.slice(0, 7))}`}
                >
                  {Number(day.slice(8))}
                </button>
              ))}
            </div>
          ) : (
            <div onKeyDown={onKeyDown} className="mt-3 grid grid-cols-3 gap-1.5">
              {larger.map(({ key, text, day }) => (
                <button
                  key={key}
                  type="button"
                  data-active={active.startsWith(key) || undefined}
                  tabIndex={active.startsWith(key) ? 0 : -1}
                  aria-pressed={Boolean(value?.startsWith(key))}
                  disabled={blocked(key, `${key}~`)}
                  onClick={() => zoom(view === "years" ? "months" : "days", day)}
                  className={`h-14 rounded-[14px] font-semibold ${cell(Boolean(value?.startsWith(key)), now.startsWith(key), false)}`}
                >
                  {text}
                </button>
              ))}
            </div>
          )}

          <div className="mt-3 flex justify-between text-[15px] font-semibold">
            <button
              type="button"
              disabled={!value}
              onClick={() => choose(null)}
              className={`rounded-full px-4 py-2 text-mist/75 transition-colors hover:bg-mist/10 hover:text-mist disabled:invisible ${FOCUS}`}
            >
              Clear
            </button>
            <button
              type="button"
              disabled={blocked(now, now)}
              onClick={() => choose(now)}
              className={`rounded-full px-4 py-2 text-lilac transition-colors hover:bg-mist/10 hover:text-mist disabled:invisible ${FOCUS}`}
            >
              Today
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
