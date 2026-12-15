'use client';

import { useId, useRef, useState, type KeyboardEvent } from "react";

export type SelectOption = { value: string; label: string };

const revealList = (list: HTMLUListElement | null) => list?.scrollIntoView({ block: "nearest", behavior: "instant" });
const revealOption = (option: HTMLLIElement | null) =>
  option?.scrollIntoView({ block: "nearest", behavior: "instant" });

export function Select({
  label,
  value,
  options,
  onChange,
  className = "",
}: {
  label: string;
  value: string;
  options: SelectOption[];
  onChange: (value: string) => void;
  className?: string;
}) {
  const id = useId();
  const typed = useRef({ text: "", at: 0 });
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const selected = Math.max(
    0,
    options.findIndex((option) => option.value === value),
  );

  const show = () => {
    setActive(selected);
    setOpen(true);
  };

  const choose = (index: number) => {
    setOpen(false);
    if (options[index] && options[index].value !== value) onChange(options[index].value);
  };

  const findTyped = (key: string) => {
    const now = Date.now();
    const text = (now - typed.current.at < 600 ? typed.current.text : "") + key.toLowerCase();
    typed.current = { text, at: now };
    return options.findIndex((option) => option.label.toLowerCase().startsWith(text));
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const { key } = event;
    if (key === "Tab") return;
    if (key === "Escape") {
      setOpen(false);
      return;
    }

    if (key === "Enter" || key === " ") {
      event.preventDefault();
      if (open) choose(active);
      else show();
      return;
    }

    const from = open ? active : selected;
    const targets: Record<string, number> = {
      ArrowDown: open ? Math.min(from + 1, options.length - 1) : from,
      ArrowUp: open ? Math.max(from - 1, 0) : from,
      Home: 0,
      End: options.length - 1,
    };
    const target = targets[key] ?? (key.length === 1 ? findTyped(key) : -1);
    if (target < 0) return;
    event.preventDefault();
    setActive(target);
    setOpen(true);
  };

  return (
    <div className={`relative ${className}`}>
      <button
        type="button"
        role="combobox"
        aria-label={label}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-activedescendant={open ? `${id}-${active}` : undefined}
        onClick={(event) => {
          event.currentTarget.focus();
          if (open) setOpen(false);
          else show();
        }}
        onBlur={() => setOpen(false)}
        onKeyDown={onKeyDown}
        className={`flex h-12 w-full items-center justify-between gap-3 rounded-full px-5 text-left text-[16px] text-mist ring-1 transition-colors focus-visible:outline-2 focus-visible:outline-lilac ${open ? "bg-mist/[0.12] ring-lilac" : "bg-mist/[0.07] ring-mist/15 hover:bg-mist/[0.12]"}`}
      >
        <span className="truncate">{options[selected]?.label}</span>
        <svg
          viewBox="0 0 12 12"
          aria-hidden="true"
          className={`h-3 w-3 shrink-0 text-lilac transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        >
          <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </button>

      {open && (
        <ul
          ref={revealList}
          id={`${id}-list`}
          role="listbox"
          aria-label={label}
          onMouseDown={(event) => event.preventDefault()}
          className="absolute left-0 top-full z-30 mt-2 max-h-[min(20rem,60vh)] w-full scroll-my-28 overflow-y-auto rounded-[22px] bg-void p-1.5 shadow-[0_24px_50px_-12px_rgb(0_0_0/0.9)] ring-1 ring-mist/20 transition-[opacity,translate] duration-200 [scrollbar-color:var(--color-lilac)_transparent] [scrollbar-width:thin] starting:-translate-y-1 starting:opacity-0"
        >
          {options.map((option, index) => (
            <li
              key={option.value}
              ref={index === active ? revealOption : undefined}
              id={`${id}-${index}`}
              role="option"
              aria-selected={index === selected}
              onClick={() => choose(index)}
              onMouseMove={() => setActive(index)}
              className={`cursor-pointer break-words rounded-[18px] px-3.5 leading-[1.3] py-2.5 text-[15px] ${index === selected ? "bg-cobalt font-semibold text-white" : index === active ? "bg-mist/[0.12] text-mist" : "text-mist/80"} ${index === selected && index === active ? "ring-2 ring-inset ring-lilac" : ""}`}
            >
              {option.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
