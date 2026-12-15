import "server-only";
import { headers } from "next/headers";

export async function getUser() {
  const requestHeaders = await headers();
  if (!process.env.DATABASE_URL || !process.env.BETTER_AUTH_SECRET) return null;
  const { auth } = await import("@/server/auth");
  const session = await auth.api.getSession({ headers: requestHeaders });
  return session?.user ?? null;
}
