import "server-only";
import { ApiKeyStrategy, createClient, OAuthStrategy } from "@wix/sdk";
import { categories, posts, tags } from "@wix/blog";
import { items } from "@wix/data";
import { emailSubscriptions } from "@wix/email-subscriptions";
import { submissions } from "@wix/forms";
import { members } from "@wix/members";
import { wixEnv } from "./env";

/*
 * Two server-only clients:
 *
 * - readClient: OAuth visitor strategy with the headless client ID. The SDK mints
 *   anonymous visitor tokens on first use and renews them when they expire, so one
 *   module-level instance is reused across requests. No token reaches the browser.
 * - writeClient: API key strategy, used only from Server Actions for form
 *   submissions and email subscriptions (writes the visitor role is not documented
 *   to allow).
 *
 * Only lib/wix/* imports this file. Components never call the SDK directly.
 */

function makeReadClient(clientId: string) {
  return createClient({
    modules: { posts, categories, tags, members, items },
    auth: OAuthStrategy({ clientId }),
  });
}

function makeWriteClient(apiKey: string, siteId: string) {
  return createClient({
    modules: { submissions, emailSubscriptions },
    auth: ApiKeyStrategy({ apiKey, siteId }),
  });
}

type ReadClient = ReturnType<typeof makeReadClient>;
type WriteClient = ReturnType<typeof makeWriteClient>;

let readClient: ReadClient | undefined;
let writeClient: WriteClient | undefined;

export function getReadClient(): ReadClient {
  if (!wixEnv.clientId) throw new Error("WIX_CLIENT_ID is not set");
  readClient ??= makeReadClient(wixEnv.clientId);
  return readClient;
}

export function getWriteClient(): WriteClient {
  if (!wixEnv.apiKey || !wixEnv.siteId) throw new Error("WIX_API_KEY and WIX_SITE_ID are required");
  writeClient ??= makeWriteClient(wixEnv.apiKey, wixEnv.siteId);
  return writeClient;
}

/** Turns an SDK error into a short message safe to log (no tokens, no payloads). */
export function describeWixError(error: unknown): string {
  if (error && typeof error === "object") {
    const e = error as { message?: string; details?: { applicationError?: { code?: string } } };
    const code = e.details?.applicationError?.code;
    return [code, e.message].filter(Boolean).join(": ").slice(0, 300) || "Unknown Wix error";
  }
  return String(error).slice(0, 300);
}
