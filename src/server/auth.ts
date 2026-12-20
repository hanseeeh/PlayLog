import "server-only";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { betterAuth } from "better-auth/minimal";
import { db } from "@/server/db";
import * as schema from "@/server/db/schema";
import { PASSWORD_MAX, PASSWORD_MIN } from "@/lib/account";

const { GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, TWITCH_CLIENT_ID, TWITCH_CLIENT_SECRET } = process.env;

export const auth = betterAuth({
  appName: "PlayLog",
  database: drizzleAdapter(db, { provider: "pg", schema }),
  emailAndPassword: { enabled: true, minPasswordLength: PASSWORD_MIN, maxPasswordLength: PASSWORD_MAX },
  trustedOrigins: process.env.NODE_ENV === "development" ? ["http://localhost:*"] : [],
  user: { deleteUser: { enabled: true } },
  socialProviders: {
    ...(GOOGLE_CLIENT_ID &&
      GOOGLE_CLIENT_SECRET && { google: { clientId: GOOGLE_CLIENT_ID, clientSecret: GOOGLE_CLIENT_SECRET } }),
    ...(TWITCH_CLIENT_ID &&
      TWITCH_CLIENT_SECRET && { twitch: { clientId: TWITCH_CLIENT_ID, clientSecret: TWITCH_CLIENT_SECRET } }),
  },
});
