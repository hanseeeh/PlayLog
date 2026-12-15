import type { NextRequest } from "next/server";
import { getGame, respond } from "@/server/catalog";

export async function GET(_request: NextRequest, context: RouteContext<"/api/games/[slug]">) {
  const { slug } = await context.params;
  return respond(() => getGame(slug));
}
