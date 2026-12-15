import "server-only";
import { neon } from "@neondatabase/serverless";
import { drizzle as drizzleNeon } from "drizzle-orm/neon-http";
import { drizzle as drizzlePostgres } from "drizzle-orm/postgres-js";
import postgres from "postgres";

const NEON_HOST = /@[^/]+\.neon\.tech[:/]/;

function connect(url: string) {
  if (NEON_HOST.test(url)) return drizzleNeon(neon(url)) as unknown as ReturnType<typeof drizzlePostgres>;
  return drizzlePostgres(postgres(url, { prepare: false, max: 5, connect_timeout: 5, idle_timeout: 20 }));
}

export const db = connect(process.env.DATABASE_URL ?? "");
