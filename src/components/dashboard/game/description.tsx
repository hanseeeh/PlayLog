'use client';

import { useState } from "react";

const LONG_TEXT = 520;

export function Description({ text }: { text: string }) {
  const [open, setOpen] = useState(false);
  const long = text.length > LONG_TEXT;
  return (
    <div>
      <p
        className={`max-w-[68ch] whitespace-pre-line text-[17px] leading-[1.7] text-mist/80 ${long && !open ? "line-clamp-6" : ""}`}
      >
        {text}
      </p>
      {long && (
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          className="mt-3 py-1 text-[16px] font-semibold text-lilac transition-colors hover:text-mist focus-visible:outline-2 focus-visible:outline-lilac"
        >
          {open ? "Show less" : "Read more"}
        </button>
      )}
    </div>
  );
}
