import { getPlatforms, respond } from "@/lib/catalog";

export function GET() {
  return respond(getPlatforms);
}
