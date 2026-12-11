import { CONSENT_COOKIE } from "./store";

/**
 * Inline script run in <head> before first paint. It marks <html data-consent>
 * "pending" when no choice exists for the current version, and CSS shows the
 * server-rendered banner only then. Visitors who have chosen never see it flash,
 * and without JavaScript (no analytics possible) it stays hidden. Without it the banner could only appear after
 * hydration, which delays it (and Largest Contentful Paint) on slow devices.
 */
export function consentScript(version: string): string {
  const name = JSON.stringify(CONSENT_COOKIE);
  const prefix = JSON.stringify(`${version}|`);
  return `(function(){try{var m=document.cookie.match(new RegExp("(?:^|; )"+${name}+"=([^;]*)"));var set=m&&decodeURIComponent(m[1]).indexOf(${prefix})===0;document.documentElement.setAttribute("data-consent",set?"set":"pending")}catch(e){}})();`;
}
