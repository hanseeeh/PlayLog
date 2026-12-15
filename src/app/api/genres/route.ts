import { getGenres, respond } from "@/lib/catalog";

export function GET() {
  return respond(getGenres);
}
