'use client';

import { createContext, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import type { EntryChange, Game, LibraryEntry } from "@/lib/games";
import { addGame, getLocalLibrary, removeGame, saveLocalLibrary, updateGame, useLocalLibrary } from "@/lib/library";
import { openPage } from "@/lib/open-page";

type LibraryStore = {
  signedIn: boolean;
  entries: LibraryEntry[];
  add: (game: Game) => void;
  update: (id: number, change: EntryChange) => Promise<boolean>;
  remove: (id: number) => void;
};

const IMPORT_SIZE = 50;
const AccountLibrary = createContext<LibraryStore | null>(null);

async function send<T>(url: string, method: string, body?: unknown): Promise<T> {
  const response = await fetch(url, {
    method,
    headers: body ? { "Content-Type": "application/json" } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await response.json().catch(() => null);
  if (response.status === 401) openPage("/login");
  if (!response.ok) throw new Error(data?.error ?? "Your library did not save. Try again in a moment.");
  return data;
}

const updateLocal = async (id: number, change: EntryChange) => {
  updateGame(id, change);
  return true;
};

export function useLibrary(): LibraryStore {
  const account = useContext(AccountLibrary);
  const entries = useLocalLibrary();
  return account ?? { signedIn: false, entries, add: addGame, update: updateLocal, remove: removeGame };
}

export function LibraryProvider({ initial, children }: { initial: LibraryEntry[]; children: ReactNode }) {
  const [entries, setEntries] = useState(initial);
  const [error, setError] = useState("");
  const queue = useRef<Promise<boolean>>(Promise.resolve(true));

  const actions = useMemo(() => {
    const save = (change: (entries: LibraryEntry[]) => LibraryEntry[], request: () => Promise<unknown>) => {
      setError("");
      setEntries(change);
      queue.current = queue.current
        .then(request)
        .then(() => true)
        .catch(async (reason: Error) => {
          setError(reason.message);
          const saved = await send<LibraryEntry[]>("/api/library", "GET").catch(() => null);
          if (saved) setEntries(saved);
          return false;
        });
      return queue.current;
    };
    return {
      add: (game: Game) =>
        save(
          (current) =>
            current.some(({ id }) => id === game.id)
              ? current
              : [{ ...game, status: "Backlog", addedAt: Date.now() }, ...current],
          () => send("/api/library", "POST", [{ id: game.id, slug: game.slug }]),
        ),
      update: (id: number, change: EntryChange) =>
        save(
          (current) => current.map((entry) => (entry.id === id ? { ...entry, ...change } : entry)),
          () => send(`/api/library/${id}`, "PUT", change),
        ),
      remove: (id: number) =>
        save(
          (current) => current.filter((entry) => entry.id !== id),
          () => send(`/api/library/${id}`, "DELETE"),
        ),
    };
  }, []);

  useEffect(() => {
    const local = getLocalLibrary().slice(0, IMPORT_SIZE);
    if (local.length === 0) return;
    const games = local.map(({ id, slug, status, addedAt }) => ({ id, slug, status, addedAt }));
    queue.current = queue.current
      .then(async () => {
        const { added } = await send<{ added: number[] }>("/api/library", "POST", games);
        saveLocalLibrary(getLocalLibrary().filter(({ id }) => !added.includes(id)));
        setEntries(await send<LibraryEntry[]>("/api/library", "GET"));
        return true;
      })
      .catch(() => false);
  }, []);

  const store = useMemo(() => ({ signedIn: true, entries, ...actions }), [entries, actions]);

  return (
    <AccountLibrary value={store}>
      {children}
      {error && (
        <div
          role="alert"
          className="fixed inset-x-4 bottom-24 z-[70] mx-auto flex max-w-[520px] items-center justify-between gap-4 rounded-[18px] bg-mist px-5 py-4 text-[15px] font-semibold text-void shadow-[0_24px_50px_-18px_rgb(0_0_0/0.9)]"
        >
          {error}
          <button type="button" onClick={() => setError("")} className="shrink-0 text-indigo hover:text-cobalt">
            Close
          </button>
        </div>
      )}
    </AccountLibrary>
  );
}
