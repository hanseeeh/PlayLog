import { z } from "zod";
import { STATUSES } from "@/lib/games";
import { respondToUser } from "@/server/library-api";
import { addToLibrary, readLibrary } from "@/server/library-store";

const entriesSchema = z
  .array(
    z.object({
      id: z.number().int().positive(),
      slug: z.string().min(1).max(300),
      status: z.enum(STATUSES).default("Backlog"),
      addedAt: z.number().int().positive().optional(),
    }),
  )
  .min(1)
  .max(50);

export function GET() {
  return respondToUser(readLibrary);
}

export async function POST(request: Request) {
  const body = entriesSchema.safeParse(await request.json().catch(() => null));
  if (!body.success) return Response.json({ error: z.prettifyError(body.error) }, { status: 400 });
  return respondToUser(async (userId) => {
    const added = await addToLibrary(userId, body.data);
    if (added.length === 0) throw new Error("No games could be added");
    return { added };
  });
}
