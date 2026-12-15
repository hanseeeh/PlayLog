import { getGenres, respond } from "@/lib/rawg";

export function GET() {
  return respond(getGenres);
}
