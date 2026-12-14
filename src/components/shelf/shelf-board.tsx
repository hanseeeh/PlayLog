"use client";

import { useMemo, useState } from "react";
import { groupEntries, type GroupBy, sortEntries, type SortBy } from "@/lib/shelf";
import type { Entry, Platform } from "@/lib/types";
import { ShelfTrack } from "./shelf-track";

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
          Height is your rating. Thickness is hours played. Click a case to pull it out.
        </p>
      </div>

      <div className="mt-8">
        <ShelfTrack groups={groups} />
      </div>
    </section>
  );
}
