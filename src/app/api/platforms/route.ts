import { getPlatforms, respond } from "@/lib/rawg";

export function GET() {
  return respond(getPlatforms);
}
