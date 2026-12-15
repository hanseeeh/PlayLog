import { boolean, date, index, integer, jsonb, pgTable, primaryKey, real, text, timestamp } from "drizzle-orm/pg-core";
import type { GameExtras, Status, Tag } from "@/lib/games";

const moment = (name: string) => timestamp(name, { withTimezone: true });
const createdAt = () => moment("created_at").notNull().defaultNow();
const updatedAt = () =>
  moment("updated_at")
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date());

export const user = pgTable("user", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  emailVerified: boolean("email_verified").notNull().default(false),
  image: text("image"),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
}).enableRLS();

const userId = () =>
  text("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" });

export const session = pgTable(
  "session",
  {
    id: text("id").primaryKey(),
    expiresAt: moment("expires_at").notNull(),
    token: text("token").notNull().unique(),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
    ipAddress: text("ip_address"),
    userAgent: text("user_agent"),
    userId: userId(),
  },
  (table) => [index("session_user_id_idx").on(table.userId)],
).enableRLS();

export const account = pgTable(
  "account",
  {
    id: text("id").primaryKey(),
    accountId: text("account_id").notNull(),
    providerId: text("provider_id").notNull(),
    userId: userId(),
    accessToken: text("access_token"),
    refreshToken: text("refresh_token"),
    idToken: text("id_token"),
    accessTokenExpiresAt: moment("access_token_expires_at"),
    refreshTokenExpiresAt: moment("refresh_token_expires_at"),
    scope: text("scope"),
    password: text("password"),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (table) => [index("account_user_id_idx").on(table.userId)],
).enableRLS();

export const verification = pgTable(
  "verification",
  {
    id: text("id").primaryKey(),
    identifier: text("identifier").notNull(),
    value: text("value").notNull(),
    expiresAt: moment("expires_at").notNull(),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (table) => [index("verification_identifier_idx").on(table.identifier)],
).enableRLS();

export const game = pgTable(
  "game",
  {
    id: integer("id").primaryKey(),
    slug: text("slug").notNull(),
    title: text("title").notNull(),
    image: text("image"),
    released: text("released"),
    rating: real("rating"),
    metacritic: integer("metacritic"),
    added: integer("added").notNull().default(0),
    platforms: jsonb("platforms").$type<Tag[]>().notNull(),
    genres: jsonb("genres").$type<Tag[]>().notNull(),
    cover: text("cover"),
    coverCheckedAt: moment("cover_checked_at"),
    extras: jsonb("extras").$type<GameExtras>(),
    extrasFetchedAt: moment("extras_fetched_at"),
    updatedAt: updatedAt(),
  },
  (table) => [index("game_slug_idx").on(table.slug), index("game_added_idx").on(table.added)],
).enableRLS();

export const gameList = pgTable(
  "game_list",
  {
    key: text("key").primaryKey(),
    total: integer("total").notNull(),
    gameIds: jsonb("game_ids").$type<number[]>().notNull(),
    fetchedAt: moment("fetched_at").notNull(),
  },
  (table) => [index("game_list_fetched_at_idx").on(table.fetchedAt)],
).enableRLS();

export const tagList = pgTable("tag_list", {
  kind: text("kind").primaryKey(),
  tags: jsonb("tags").$type<Tag[]>().notNull(),
  fetchedAt: moment("fetched_at").notNull(),
}).enableRLS();

export const libraryEntry = pgTable(
  "library_entry",
  {
    userId: userId(),
    gameId: integer("game_id")
      .notNull()
      .references(() => game.id),
    status: text("status").$type<Status>().notNull().default("Backlog"),
    rating: integer("rating"),
    hours: real("hours"),
    platform: text("platform"),
    startedOn: date("started_on", { mode: "string" }),
    finishedOn: date("finished_on", { mode: "string" }),
    note: text("note").notNull().default(""),
    addedAt: moment("added_at").notNull().defaultNow(),
    updatedAt: updatedAt(),
  },
  (table) => [primaryKey({ columns: [table.userId, table.gameId] })],
).enableRLS();
