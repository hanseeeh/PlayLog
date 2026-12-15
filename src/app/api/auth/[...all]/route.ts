import { connection } from "next/server";

async function handler(request: Request) {
  await connection();
  if (!process.env.DATABASE_URL || !process.env.BETTER_AUTH_SECRET) {
    return Response.json({ code: "NOT_CONFIGURED", message: "Accounts are not set up yet." }, { status: 503 });
  }
  const { auth } = await import("@/server/auth");
  return auth.handler(request);
}

export { handler as GET, handler as POST };
