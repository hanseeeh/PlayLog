'use client';

import { useSyncExternalStore } from "react";
import type { EntryChange, Game, LibraryEntry } from "@/lib/games";

const STORAGE_KEY = "playlog-library";
const EMPTY: LibraryEntry[] = [];
const listeners = new Set<() => void>();

let cachedRaw: string | null = null;
let cachedEntries = EMPTY;

export function getLocalLibrary() {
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

export function saveLocalLibrary(entries: LibraryEntry[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  listeners.forEach((listener) => listener());
}

export function addGame(game: Game) {
  const entries = getLocalLibrary();
  if (entries.some((entry) => entry.id === game.id)) return;
  saveLocalLibrary([{ ...game, cover: undefined, status: "Backlog", addedAt: Date.now() }, ...entries]);
}

export function updateGame(id: number, change: EntryChange) {
  saveLocalLibrary(getLocalLibrary().map((entry) => (entry.id === id ? { ...entry, ...change } : entry)));
}

export function removeGame(id: number) {
  saveLocalLibrary(getLocalLibrary().filter((entry) => entry.id !== id));
}

export function useLocalLibrary() {
  return useSyncExternalStore(subscribe, getLocalLibrary, () => EMPTY);
}
