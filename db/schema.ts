import { pgTable, bigserial, text, timestamp, index } from "drizzle-orm/pg-core";

// One row per page view. No cookies or raw IP addresses are stored:
// visitorId is a salted, daily-rotating hash, so visitors can be counted
// per day without being identifiable or tracked across days.
export const pageViews = pgTable(
  "page_views",
  {
    id: bigserial({ mode: "number" }).primaryKey(),
    path: text().notNull(),
    referrer: text(),
    country: text(),
    device: text().notNull(),
    browser: text().notNull(),
    visitorId: text("visitor_id").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    index("page_views_created_at_idx").on(t.createdAt),
    index("page_views_path_idx").on(t.path),
  ],
);
