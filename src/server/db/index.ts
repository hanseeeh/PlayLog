import "server-only";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";

const client = postgres(process.env.DATABASE_URL!, { prepare: false, max: 5, connect_timeout: 5, idle_timeout: 20 });

export const db = drizzle(client);
