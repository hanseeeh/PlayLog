import { STATUSES, type Sort } from "@/lib/games";

export const FILTER_WIDTH = "min-w-[9rem] flex-1 sm:w-52 sm:flex-none";
export const SORT_OPTIONS: { value: Sort; label: string }[] = [
  { value: "newest", label: "Newest" },
  { value: "popular", label: "Most popular" },
  { value: "rated", label: "Best reviewed" },
];
export const STATUS_OPTIONS = STATUSES.map((status) => ({ value: status, label: status }));
export const FIELD =
  "h-12 rounded-full bg-mist/[0.07] px-5 text-[16px] text-mist ring-1 ring-mist/15 placeholder:text-mist/50 focus:outline-2 focus:outline-lilac";
