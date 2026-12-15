import type { NextRequest } from "next/server";
import { z } from "zod";
import { getCover, respond } from "@/server/catalog";

const querySchema = z.object({
  id: z.coerce.number().int().positive(),
  name: z.string().trim().min(1).max(300),
});

export async function GET(request: NextRequest, context: RouteContext<"/api/covers/[id]">) {
  const { id } = await context.params;
  const query = querySchema.safeParse({ id, name: request.nextUrl.searchParams.get("name") });
  if (!query.success) return Response.json({ error: z.prettifyError(query.error) }, { status: 400 });

  const response = await respond(async () => ({ url: await getCover(query.data.id, query.data.name) }));
  if (response.ok) response.headers.set("Cache-Control", "public, max-age=604800");
  return response;
}
