import "server-only";
import { io } from "next/cache";
import { headers } from "next/headers";

export class AccountUnavailable extends Error {}

async function readSession(requestHeaders: Headers) {
  const { auth } = await import("@/server/auth");
  try {
    return await auth.api.getSession({ headers: requestHeaders });
  } catch {
    throw new AccountUnavailable("The account database could not be reached");
  }
}

export async function getUser() {
  const requestHeaders = await headers();
  if (!process.env.DATABASE_URL || !process.env.BETTER_AUTH_SECRET) return null;
  await io();
  const session = await readSession(requestHeaders);
  return session?.user ?? null;
}

export async function getAccount() {
  const user = await getUser();
  if (!user) return null;
  const { auth } = await import("@/server/auth");
  const accounts = await auth.api.listUserAccounts({ headers: await headers() });
  return {
    name: user.name,
    email: user.email,
    hasPassword: accounts.some(({ providerId }) => providerId === "credential"),
  };
}
