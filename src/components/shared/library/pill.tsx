'use client';

import type { ReactNode } from "react";

export function Pill({ active, onClick, children }: { active: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`rounded-full px-5 py-2.5 text-[15px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lilac ${active ? "bg-cobalt text-white" : "bg-mist/[0.07] text-mist/80 hover:bg-mist/15"}`}
    >
      {children}
    </button>
  );
}
