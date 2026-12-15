CREATE TABLE "game" (
	"id" integer PRIMARY KEY NOT NULL,
	"slug" text NOT NULL,
	"title" text NOT NULL,
	"image" text,
	"released" text,
	"rating" real,
	"metacritic" integer,
	"added" integer DEFAULT 0 NOT NULL,
	"platforms" jsonb NOT NULL,
	"genres" jsonb NOT NULL,
	"cover" text,
	"cover_checked_at" timestamp with time zone,
	"extras" jsonb,
	"extras_fetched_at" timestamp with time zone,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "game" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
CREATE TABLE "game_list" (
	"key" text PRIMARY KEY NOT NULL,
	"total" integer NOT NULL,
	"game_ids" jsonb NOT NULL,
	"fetched_at" timestamp with time zone NOT NULL
);
--> statement-breakpoint
ALTER TABLE "game_list" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
CREATE TABLE "tag_list" (
	"kind" text PRIMARY KEY NOT NULL,
	"tags" jsonb NOT NULL,
	"fetched_at" timestamp with time zone NOT NULL
);
--> statement-breakpoint
ALTER TABLE "tag_list" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
CREATE INDEX "game_slug_idx" ON "game" USING btree ("slug");--> statement-breakpoint
CREATE INDEX "game_added_idx" ON "game" USING btree ("added");--> statement-breakpoint
CREATE INDEX "game_list_fetched_at_idx" ON "game_list" USING btree ("fetched_at");