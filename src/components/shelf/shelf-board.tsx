"use client";

import { useMemo, useState } from "react";
import { groupEntries, type GroupBy, sortEntries, type SortBy } from "@/lib/shelf";
import type { Entry, Platform } from "@/lib/types";
import { Spine } from "./spine";

type Option<T extends string> = { value: T; label: string };

const GROUP_OPTIONS: Option<GroupBy>[] = [
  { value: "status", label: "Status" },
  { value: "year", label: "Year" },
];

const SORT_OPTIONS: Option<SortBy>[] = [
  { value: "rating", label: "Rating" },
  { value: "hours", label: "Hours" },
  { value: "recent", label: "Recent" },
  { value: "title", label: "Title" },
];

function Segmented<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: Option<T>[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">{label}</span>
      <div className="flex gap-3">
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            aria-pressed={value === option.value}
            className={`border-b pb-0.5 text-[13px] transition-colors ${
              value === option.value ? "border-ink text-ink" : "border-transparent text-muted hover:text-ink"
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export function ShelfBoard({ entries }: { entries: Entry[] }) {
  const [groupBy, setGroupBy] = useState<GroupBy>("status");
  const [sortBy, setSortBy] = useState<SortBy>("rating");
  const [platform, setPlatform] = useState<Platform | "all">("all");

  const platforms = useMemo(
    () => [...new Set(entries.map((entry) => entry.platform).filter((p): p is Platform => p !== null))].sort(),
    [entries],
  );

  const groups = useMemo(() => {
    const filtered = platform === "all" ? entries : entries.filter((entry) => entry.platform === platform);
    return groupEntries(filtered, groupBy).map((group) => ({ ...group, entries: sortEntries(group.entries, sortBy) }));
  }, [entries, groupBy, sortBy, platform]);

  return (
    <section>
      <div className="flex flex-wrap items-center gap-x-10 gap-y-4 border-y border-line py-4">
        <Segmented label="Group" options={GROUP_OPTIONS} value={groupBy} onChange={setGroupBy} />
        <Segmented label="Sort" options={SORT_OPTIONS} value={sortBy} onChange={setSortBy} />
        <Segmented
          label="Platform"
          options={[{ value: "all", label: "All" }, ...platforms.map((p) => ({ value: p, label: p }))]}
          value={platform}
          onChange={setPlatform}
        />
        <p className="ml-auto hidden text-[11px] text-muted lg:block">
          Height is your rating. Thickness is hours played.
        </p>
      </div>

      <div className="cabinet mt-8 overflow-hidden rounded-[6px] bg-cabinet p-2 shadow-[0_40px_60px_-30px_rgb(0_0_0/0.45)] md:p-3">
        <div className="rounded-[3px] border border-white/5 bg-[radial-gradient(ellipse_at_top,#2a241e_0%,#15120f_70%)]">
          {groups.map((group) => (
            <div key={group.key} className="relative">
              <div className="flex items-baseline justify-between px-5 pt-6 md:px-8">
                <h2 className="text-[10.5px] font-semibold uppercase tracking-[0.22em] text-paper/80">{group.label}</h2>
                <span className="font-mono text-[10px] text-paper/40">{String(group.entries.length).padStart(2, "0")}</span>
              </div>
              <div className="shelf-scroll flex items-end gap-[3px] overflow-x-auto px-5 pt-16 md:px-8" style={{ minHeight: "calc(var(--shelf-h) + 4rem)" }}>
                {group.entries.length === 0 ? (
                  <p className="self-center pb-10 font-serif text-[14px] italic text-paper/30">Nothing on this shelf yet.</p>
                ) : (
                  group.entries.map((entry, index) => <Spine key={entry.id} entry={entry} index={index} />)
                )}
              </div>
              <div className="h-3 bg-gradient-to-b from-plank to-[#221d18] shadow-[0_14px_20px_-8px_rgb(0_0_0/0.8)]" />
            </div>
          ))}
          <div className="h-6" />
        </div>
      </div>
    </section>
  );
}
