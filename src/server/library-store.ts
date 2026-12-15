import "server-only";
import { and, desc, eq, inArray } from "drizzle-orm";
import { db } from "@/server/db";
import { game, libraryEntry } from "@/server/db/schema";
import { saveGame, toGame } from "@/server/game-store";
import type { EntryChange, LibraryEntry, Status } from "@/lib/games";
import { fetchGame } from "@/server/rawg";

export type NewEntry = { id: number; slug: string; status: Status; addedAt?: number };

export async function readLibrary(userId: string): Promise<LibraryEntry[]> {
  const rows = await db
    .select({ game, entry: libraryEntry })
    .from(libraryEntry)
    .innerJoin(game, eq(game.id, libraryEntry.gameId))
    .where(eq(libraryEntry.userId, userId))
    .orderBy(desc(libraryEntry.addedAt));
  return rows.map(({ game, entry }) => {
    const { status, addedAt, rating, hours, platform, startedOn, finishedOn, note } = entry;
    const log = { rating, hours, platform, startedOn, finishedOn, note };
    return { ...toGame(game), status, addedAt: addedAt.getTime(), log };
  });
}

async function findStored(ids: number[]) {
  const rows = await db.select({ id: game.id }).from(game).where(inArray(game.id, ids));
  return new Set(rows.map(({ id }) => id));
}

export async function addToLibrary(userId: string, entries: NewEntry[]) {
  const ids = entries.map(({ id }) => id);
  let stored = await findStored(ids);
  const missing = entries.filter(({ id }) => !stored.has(id));
  if (missing.length > 0) {
    await Promise.allSettled(
      missing.map(async ({ slug }) => {
        const found = await fetchGame(slug);
        if (found) await saveGame(found.game, found.extras);
      }),
    );
    stored = await findStored(ids);
  }
  const rows = entries
    .filter(({ id }) => stored.has(id))
    .map(({ id, status, addedAt }) => ({
      userId,
      gameId: id,
      status,
      addedAt: new Date(Math.min(addedAt ?? Date.now(), Date.now())),
    }));
  if (rows.length > 0) await db.insert(libraryEntry).values(rows).onConflictDoNothing();
  return rows.map(({ gameId }) => gameId);
}

const owned = (userId: string, gameId: number) => and(eq(libraryEntry.userId, userId), eq(libraryEntry.gameId, gameId));

export async function updateEntry(userId: string, gameId: number, { status, log }: EntryChange) {
  const rows = await db
    .update(libraryEntry)
    .set({ status, ...log })
    .where(owned(userId, gameId))
    .returning({ gameId: libraryEntry.gameId });
  if (rows.length === 0) throw new Error("Game is not in this library");
}

export function removeFromLibrary(userId: string, gameId: number) {
  return db.delete(libraryEntry).where(owned(userId, gameId));
}
