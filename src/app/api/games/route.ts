import type { NextRequest } from "next/server";
import { z } from "zod";
import { MAX_PAGES, SORTS } from "@/lib/games";
import { respond, searchGames } from "@/server/catalog";

const querySchema = z.object({
  search: z.string().trim().max(100).optional(),
  platform: z.coerce.number().int().positive().optional(),
  genre: z
    .string()
    .regex(/^[a-z0-9-]+$/)
    .optional(),
  year: z.coerce.number().int().min(1950).max(2100).optional(),
  sort: z.enum(SORTS).default("popular"),
  page: z.coerce.number().int().min(1).max(MAX_PAGES).default(1),
});

export async function GET(request: NextRequest) {
  const query = querySchema.safeParse(Object.fromEntries(request.nextUrl.searchParams));
  if (!query.success) {
    return Response.json({ error: z.prettifyError(query.error) }, { status: 400 });
  }
  return respond(() => searchGames(query.data));
}
