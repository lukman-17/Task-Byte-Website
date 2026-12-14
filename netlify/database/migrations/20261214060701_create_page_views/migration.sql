CREATE TABLE "page_views" (
	"id" bigserial PRIMARY KEY,
	"path" text NOT NULL,
	"referrer" text,
	"country" text,
	"device" text NOT NULL,
	"browser" text NOT NULL,
	"visitor_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE INDEX "page_views_created_at_idx" ON "page_views" ("created_at");--> statement-breakpoint
CREATE INDEX "page_views_path_idx" ON "page_views" ("path");