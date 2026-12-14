import type { Config, Context } from "@netlify/functions";
import { createHash } from "node:crypto";
import { db } from "../../db/index.js";
import { pageViews } from "../../db/schema.js";

const BOT_PATTERN =
  /bot|crawl|spider|slurp|facebookexternalhit|preview|headless|lighthouse|pingdom|uptime|monitor|curl|wget|python|node-fetch|axios|go-http/i;

function deviceOf(ua: string) {
  if (/ipad|tablet|playbook|silk|(android(?!.*mobile))/i.test(ua)) return "Tablet";
  if (/mobi|iphone|ipod|android|blackberry|opera mini|iemobile/i.test(ua)) return "Mobile";
  return "Desktop";
}

function browserOf(ua: string) {
  if (/edg\//i.test(ua)) return "Edge";
  if (/opr\/|opera/i.test(ua)) return "Opera";
  if (/samsungbrowser/i.test(ua)) return "Samsung Internet";
  if (/firefox|fxios/i.test(ua)) return "Firefox";
  if (/chrome|crios|chromium/i.test(ua)) return "Chrome";
  if (/safari/i.test(ua)) return "Safari";
  return "Other";
}

function cleanPath(value: unknown) {
  if (typeof value !== "string" || !value.startsWith("/")) return null;
  let path = value.split(/[?#]/)[0].slice(0, 300);
  if (path.length > 1 && !path.endsWith("/") && !/\.[a-z0-9]+$/i.test(path)) path += "/";
  return path;
}

function referrerHost(value: unknown, ownHost: string) {
  if (typeof value !== "string" || !value) return null;
  try {
    const host = new URL(value).hostname.replace(/^www\./, "").toLowerCase();
    if (!host || host === ownHost.replace(/^www\./, "")) return null;
    return host.slice(0, 200);
  } catch {
    return null;
  }
}

export default async (req: Request, context: Context) => {
  const ua = req.headers.get("user-agent") || "";
  if (!ua || BOT_PATTERN.test(ua)) return new Response(null, { status: 204 });

  let body: { path?: unknown; referrer?: unknown };
  try {
    body = JSON.parse(await req.text());
  } catch {
    return new Response("Invalid body", { status: 400 });
  }

  const path = cleanPath(body.path);
  if (!path || path.startsWith("/dashboard")) return new Response(null, { status: 204 });

  const ownHost = new URL(req.url).hostname.toLowerCase();
  const day = new Date().toISOString().slice(0, 10);
  const salt = process.env.DASHBOARD_PASSWORD || context.site.id || "task-byte";
  const visitorId = createHash("sha256")
    .update(`${salt}|${day}|${context.ip}|${ua}`)
    .digest("hex")
    .slice(0, 32);

  context.waitUntil(
    db
      .insert(pageViews)
      .values({
        path,
        referrer: referrerHost(body.referrer, ownHost),
        country: context.geo?.country?.name || null,
        device: deviceOf(ua),
        browser: browserOf(ua),
        visitorId,
      })
      .then(() => undefined)
      .catch((error) => console.error("Failed to record page view", error)),
  );

  return new Response(null, { status: 204 });
};

export const config: Config = {
  path: "/api/track",
  method: "POST",
};
