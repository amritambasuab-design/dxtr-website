import "server-only";
import { createVerify } from "node:crypto";
import { wixTags } from "./cache-tags";
import { wixEnv } from "./env";

/*
 * Verifies Wix webhook calls. Wix sends the event as a JWT signed with RS256;
 * the public key is shown in the custom app's Webhooks page in the Wix dashboard
 * and stored in WIX_WEBHOOK_PUBLIC_KEY (PEM; "\n" escapes are accepted).
 */

const b64url = (s: string) => Buffer.from(s.replace(/-/g, "+").replace(/_/g, "/"), "base64");

export function verifyWixJwt(token: string, publicKeyPem: string): Record<string, unknown> | null {
  const parts = token.trim().split(".");
  if (parts.length !== 3) return null;
  const [header, payload, signature] = parts as [string, string, string];
  try {
    const { alg } = JSON.parse(b64url(header).toString("utf8")) as { alg?: string };
    if (alg !== "RS256") return null;
    const verifier = createVerify("RSA-SHA256");
    verifier.update(`${header}.${payload}`);
    const key = publicKeyPem.includes("\\n") ? publicKeyPem.replace(/\\n/g, "\n") : publicKeyPem;
    if (!verifier.verify(key, b64url(signature))) return null;
    const claims = JSON.parse(b64url(payload).toString("utf8")) as Record<string, unknown> & {
      exp?: number;
    };
    if (typeof claims.exp === "number" && claims.exp * 1000 < Date.now()) return null;
    return claims;
  } catch {
    return null;
  }
}

/** Wix nests JSON strings inside JSON; collect every eventType found at any depth. */
function findEventTypes(value: unknown, out: string[] = [], depth = 0): string[] {
  if (depth > 5 || value == null) return out;
  if (typeof value === "string") {
    if (value.startsWith("{")) {
      try {
        findEventTypes(JSON.parse(value), out, depth + 1);
      } catch {
        /* not JSON */
      }
    }
    return out;
  }
  if (typeof value === "object") {
    for (const [k, v] of Object.entries(value)) {
      if (k === "eventType" && typeof v === "string") out.push(v);
      else findEventTypes(v, out, depth + 1);
    }
  }
  return out;
}

/** Maps Wix event types to the cache tags they affect. */
export function tagsForWixEvent(claims: Record<string, unknown>): string[] {
  const tags = new Set<string>();
  for (const type of findEventTypes(claims)) {
    const t = type.toLowerCase();
    if (t.includes("blog")) {
      // Post changes alter category and tag counts too.
      tags.add(wixTags.posts);
      tags.add(wixTags.categories);
      tags.add(wixTags.tags);
    }
    if (t.includes("member")) tags.add(wixTags.authors);
    if (t.includes("data") && t.includes("item")) {
      for (const c of Object.values(wixEnv.collections)) tags.add(wixTags.cms(c));
    }
  }
  return [...tags];
}

/** Tags a caller may request on the secret-protected path. */
export function allWixTags(): string[] {
  return [
    wixTags.posts,
    wixTags.categories,
    wixTags.tags,
    wixTags.authors,
    ...Object.values(wixEnv.collections).map(wixTags.cms),
  ];
}
