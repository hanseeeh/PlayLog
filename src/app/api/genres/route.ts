import { getGenres, respond } from "@/server/catalog";

export function GET() {
  return respond(getGenres);
}
