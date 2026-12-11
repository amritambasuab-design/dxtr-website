/*
 * Cookie consent store (browser only). The choice is kept in a first-party,
 * strictly necessary cookie so static pages stay static: nothing about consent
 * is read on the server.
 *
 * Cookie format: dxtr_consent=<version>|<analytics 0/1>|<unix seconds>
 */

export const CONSENT_COOKIE = "dxtr_consent";
const MAX_AGE_DAYS = 180;

export type Consent = { version: string; analytics: boolean; at: number };

let cachedRaw: string | null | undefined;
let cachedValue: Consent | null = null;
const listeners = new Set<() => void>();

function readRaw(): string | null {
  const match = document.cookie.split("; ").find((c) => c.startsWith(`${CONSENT_COOKIE}=`));
  return match ? decodeURIComponent(match.slice(CONSENT_COOKIE.length + 1)) : null;
}

function parse(raw: string | null, currentVersion: string): Consent | null {
  if (!raw) return null;
  const [version, analytics, at] = raw.split("|");
  // A changed notice needs fresh consent.
  if (version !== currentVersion) return null;
  return { version, analytics: analytics === "1", at: Number(at) || 0 };
}

export function getConsentSnapshot(currentVersion: string): Consent | null {
  const raw = readRaw();
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    cachedValue = parse(raw, currentVersion);
  }
  return cachedValue;
}

export function subscribeConsent(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function saveConsent(version: string, analytics: boolean) {
  const value = `${version}|${analytics ? 1 : 0}|${Math.floor(Date.now() / 1000)}`;
  const secure = location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${CONSENT_COOKIE}=${encodeURIComponent(value)}; Max-Age=${
    MAX_AGE_DAYS * 86400
  }; Path=/; SameSite=Lax${secure}`;
  if (!analytics) clearAnalyticsCookies();
  listeners.forEach((l) => l());
}

/** Remove Google Analytics cookies when consent is refused or withdrawn. */
function clearAnalyticsCookies() {
  const host = location.hostname;
  const domains = ["", host, `.${host}`, `.${host.split(".").slice(-2).join(".")}`];
  for (const name of document.cookie.split("; ").map((c) => c.split("=")[0] ?? "")) {
    if (name === "_ga" || name.startsWith("_ga_") || name === "_gid") {
      for (const d of domains) {
        document.cookie = `${name}=; Max-Age=0; Path=/${d ? `; Domain=${d}` : ""}`;
      }
    }
  }
}
