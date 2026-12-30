import type { Config } from "@netlify/functions";
import { getDatabase } from "@netlify/database";
import { createHash, timingSafeEqual } from "node:crypto";

const RANGES = new Set([1, 7, 30, 90]);

function authorised(req: Request) {
  const expected = process.env.DASHBOARD_PASSWORD;
  if (!expected) return false;
  const given = (req.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
  const a = createHash("sha256").update(given).digest();
  const b = createHash("sha256").update(expected).digest();
  return given.length > 0 && timingSafeEqual(a, b);
}

function validTimeZone(tz: string | null) {
  if (!tz) return "UTC";
  try {
    new Intl.DateTimeFormat("en", { timeZone: tz });
    return tz;
  } catch {
    return "UTC";
  }
}

const num = (v: unknown) => Number(v) || 0;

export default async (req: Request) => {
  if (!process.env.DASHBOARD_PASSWORD) {
    return Response.json({ error: "The dashboard password is not configured." }, { status: 503 });
  }
  if (!authorised(req)) {
    return Response.json({ error: "Incorrect password." }, { status: 401 });
  }

  const url = new URL(req.url);
  const requested = Number(url.searchParams.get("days"));
  const days = RANGES.has(requested) ? requested : 7;
  const tz = validTimeZone(url.searchParams.get("tz"));

  const { sql } = getDatabase();
  const now = new Date();
  const start = new Date(now.getTime() - days * 86400000);
  const prevStart = new Date(start.getTime() - days * 86400000);
  const hourly = days === 1;
  const bucket = hourly ? "hour" : "day";

  const [totals, previous, live, series, pages, referrers, countries, devices, browsers, recent] =
    await Promise.all([
      sql`SELECT count(*) AS views, count(DISTINCT visitor_id) AS visitors
          FROM page_views WHERE created_at >= ${start}`,
      sql`SELECT count(*) AS views, count(DISTINCT visitor_id) AS visitors
          FROM page_views WHERE created_at >= ${prevStart} AND created_at < ${start}`,
      sql`SELECT count(DISTINCT visitor_id) AS visitors
          FROM page_views WHERE created_at >= now() - interval '30 minutes'`,
      sql`SELECT to_char(date_trunc(${bucket}, created_at AT TIME ZONE ${tz}), 'YYYY-MM-DD"T"HH24:00') AS bucket,
                 count(*) AS views, count(DISTINCT visitor_id) AS visitors
          FROM page_views WHERE created_at >= ${start}
          GROUP BY 1 ORDER BY 1`,
      sql`SELECT path AS label, count(*) AS views, count(DISTINCT visitor_id) AS visitors
          FROM page_views WHERE created_at >= ${start}
          GROUP BY path ORDER BY views DESC LIMIT 12`,
      sql`SELECT coalesce(referrer, 'Direct / none') AS label, count(DISTINCT visitor_id) AS visitors
          FROM page_views WHERE created_at >= ${start}
          GROUP BY 1 ORDER BY visitors DESC LIMIT 10`,
      sql`SELECT coalesce(country, 'Unknown') AS label, count(DISTINCT visitor_id) AS visitors
          FROM page_views WHERE created_at >= ${start}
          GROUP BY 1 ORDER BY visitors DESC LIMIT 10`,
      sql`SELECT device AS label, count(DISTINCT visitor_id) AS visitors
          FROM page_views WHERE created_at >= ${start}
          GROUP BY 1 ORDER BY visitors DESC`,
      sql`SELECT browser AS label, count(DISTINCT visitor_id) AS visitors
          FROM page_views WHERE created_at >= ${start}
          GROUP BY 1 ORDER BY visitors DESC LIMIT 8`,
      sql`SELECT path, referrer, country, device, created_at
          FROM page_views ORDER BY created_at DESC LIMIT 15`,
    ]);

  const list = (rows: any[]) =>
    rows.map((r) => ({ label: String(r.label), visitors: num(r.visitors), ...(r.views !== undefined && { views: num(r.views) }) }));

  return Response.json(
    {
      range: { days, hourly, timeZone: tz, start: start.toISOString(), end: now.toISOString() },
      totals: { views: num(totals[0]?.views), visitors: num(totals[0]?.visitors) },
      previous: { views: num(previous[0]?.views), visitors: num(previous[0]?.visitors) },
      liveVisitors: num(live[0]?.visitors),
      series: series.map((r: any) => ({ bucket: String(r.bucket), views: num(r.views), visitors: num(r.visitors) })),
      pages: list(pages),
      referrers: list(referrers),
      countries: list(countries),
      devices: list(devices),
      browsers: list(browsers),
      recent: recent.map((r: any) => ({
        path: r.path,
        referrer: r.referrer,
        country: r.country,
        device: r.device,
        at: new Date(r.created_at).toISOString(),
      })),
    },
    { headers: { "cache-control": "no-store" } },
  );
};

export const config: Config = {
  path: "/api/stats",
  method: "GET",
};
