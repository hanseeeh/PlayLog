import { z } from "zod";
import { STATUSES } from "@/lib/games";
import { respondToUser } from "@/server/library-api";
import { removeFromLibrary, updateStatus } from "@/server/library-store";

const idSchema = z.coerce.number().int().positive();
const bodySchema = z.object({ status: z.enum(STATUSES) });

export async function PUT(request: Request, { params }: RouteContext<"/api/library/[id]">) {
  const id = idSchema.safeParse((await params).id);
  const body = bodySchema.safeParse(await request.json().catch(() => null));
  if (!id.success || !body.success) return Response.json({ error: "Pick a valid game and status." }, { status: 400 });
  return respondToUser(async (userId) => {
    await updateStatus(userId, id.data, body.data.status);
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
