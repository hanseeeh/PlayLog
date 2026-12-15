import { z } from "zod";
import { MAX_RATING, STATUSES } from "@/lib/games";
import { respondToUser } from "@/server/library-api";
import { removeFromLibrary, updateEntry } from "@/server/library-store";

const idSchema = z.coerce.number().int().positive();
const daySchema = z.iso.date().nullable();
const logSchema = z
  .object({
    rating: z.number().int().min(1).max(MAX_RATING).nullable(),
    hours: z.number().min(0).max(100000).nullable(),
    platform: z.string().min(1).max(100).nullable(),
    startedOn: daySchema,
    finishedOn: daySchema,
    note: z.string().trim().max(2000),
  })
  .refine(({ startedOn, finishedOn }) => !startedOn || !finishedOn || startedOn <= finishedOn);
const bodySchema = z
  .object({ status: z.enum(STATUSES).optional(), log: logSchema.optional() })
  .refine(({ status, log }) => status || log);

export async function PUT(request: Request, { params }: RouteContext<"/api/library/[id]">) {
  const id = idSchema.safeParse((await params).id);
  const body = bodySchema.safeParse(await request.json().catch(() => null));
  if (!id.success || !body.success)
    return Response.json({ error: "Check the details of this game, then save again." }, { status: 400 });
  return respondToUser(async (userId) => {
    await updateEntry(userId, id.data, body.data);
    return { id: id.data };
  });
}

export async function DELETE(_request: Request, { params }: RouteContext<"/api/library/[id]">) {
  const id = idSchema.safeParse((await params).id);
  if (!id.success) return Response.json({ error: "Pick a valid game." }, { status: 400 });
  return respondToUser(async (userId) => {
    await removeFromLibrary(userId, id.data);
    return { id: id.data };
  });
}
