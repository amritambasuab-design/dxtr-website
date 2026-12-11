import { timingSafeEqual } from "node:crypto";
import { revalidateTag } from "next/cache";
import type { NextRequest } from "next/server";
import { wixTags } from "@/lib/wix/cache-tags";
import { allWixTags, tagsForWixEvent, verifyWixJwt } from "@/lib/wix/webhook";

/*
 * On-demand revalidation. Two ways in:
 *
 * 1. Shared secret (manual calls, Zapier, n8n):
 *      POST /api/revalidate
 *      Authorization: Bearer <REVALIDATE_SECRET>   (or ?secret=<REVALIDATE_SECRET>)
 *      Body (optional JSON): { "scope": "posts" | "cms" | "all" } or { "tags": ["wix:posts"] }
 *    With no body, blog content is revalidated.
 *
 * 2. Signed Wix webhook (custom app subscribed to Blog events):
 *      POST /api/revalidate with the Wix JWT as the raw body.
 *      Verified with WIX_WEBHOOK_PUBLIC_KEY; tags chosen from the event type.
 *
 * Tags expire immediately ({ expire: 0 }) because the caller is outside a Server Action.
 */

function safeEqual(a: string, b: string): boolean {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

function secretFrom(req: NextRequest): string | null {
  const auth = req.headers.get("authorization");
  if (auth?.startsWith("Bearer ")) return auth.slice(7).trim();
  return req.headers.get("x-revalidate-secret") ?? req.nextUrl.searchParams.get("secret");
}

function tagsFromBody(body: unknown): string[] {
  const allowed = new Set(allWixTags());
  if (body && typeof body === "object") {
    const b = body as { scope?: string; tags?: unknown };
    if (Array.isArray(b.tags)) {
      return b.tags.filter((t): t is string => typeof t === "string" && allowed.has(t));
    }
    if (b.scope === "all") return [...allowed];
    if (b.scope === "cms") return [...allowed].filter((t) => t.startsWith("wix:cms:"));
  }
  return [wixTags.posts, wixTags.categories, wixTags.tags];
}

function revalidate(tags: string[]) {
  for (const tag of tags) revalidateTag(tag, { expire: 0 });
  return Response.json({ revalidated: tags.length > 0, tags });
}

export async function POST(req: NextRequest) {
  const raw = await req.text();
  const configuredSecret = process.env.REVALIDATE_SECRET;
  const providedSecret = secretFrom(req);

  // Path 1: shared secret.
  if (providedSecret !== null) {
    if (!configuredSecret || !safeEqual(providedSecret, configuredSecret)) {
      return Response.json({ error: "Unauthorised" }, { status: 401 });
    }
    let body: unknown = null;
    try {
      body = raw ? JSON.parse(raw) : null;
    } catch {
      return Response.json({ error: "Body must be JSON" }, { status: 400 });
    }
    return revalidate(tagsFromBody(body));
  }

  // Path 2: signed Wix webhook.
  const publicKey = process.env.WIX_WEBHOOK_PUBLIC_KEY;
  if (publicKey && raw) {
    const claims = verifyWixJwt(raw, publicKey);
    if (!claims) return Response.json({ error: "Invalid signature" }, { status: 401 });
    // Always answer 200 to a verified webhook so Wix does not retry unrelated events.
    return revalidate(tagsForWixEvent(claims));
  }

  return Response.json({ error: "Unauthorised" }, { status: 401 });
}

export function GET() {
  return Response.json({ error: "Use POST" }, { status: 405, headers: { Allow: "POST" } });
}
