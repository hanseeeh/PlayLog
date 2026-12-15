'use client';

import { useSyncExternalStore } from "react";
import type { Game } from "@/lib/games";

export const STATUSES = ["Playing", "Completed", "Backlog", "Dropped", "Wishlist"] as const;

export type Status = (typeof STATUSES)[number];
export type LibraryEntry = Game & { status: Status; addedAt: number };

const STORAGE_KEY = "playlog-library";
const EMPTY: LibraryEntry[] = [];
const listeners = new Set<() => void>();

let cachedRaw: string | null = null;
let cachedEntries = EMPTY;

function getSnapshot() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw === cachedRaw) return cachedEntries;
  cachedRaw = raw;
  try {
    const parsed: unknown = raw ? JSON.parse(raw) : EMPTY;
    cachedEntries = Array.isArray(parsed) ? parsed : EMPTY;
  } catch {
    cachedEntries = EMPTY;
  }
  return cachedEntries;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

function save(entries: LibraryEntry[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  listeners.forEach((listener) => listener());
}

export function addGame(game: Game) {
  const entries = getSnapshot();
  if (entries.some((entry) => entry.id === game.id)) return;
  save([{ ...game, status: "Backlog", addedAt: Date.now() }, ...entries]);
}

export function setStatus(id: number, status: Status) {
  save(getSnapshot().map((entry) => (entry.id === id ? { ...entry, status } : entry)));
}

export function removeGame(id: number) {
  save(getSnapshot().filter((entry) => entry.id !== id));
}

export function useLibrary() {
  return useSyncExternalStore(subscribe, getSnapshot, () => EMPTY);
}
