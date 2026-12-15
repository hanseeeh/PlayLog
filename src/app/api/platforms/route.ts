import { getPlatforms, respond } from "@/server/catalog";

export function GET() {
  return respond(getPlatforms);
}
