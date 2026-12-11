"use client";

import { useSyncExternalStore } from "react";
import { HONEYPOT_FIELD, SOURCE_FIELD, STARTED_AT_FIELD } from "@/lib/forms/fields";

// Time the page's scripts loaded. 0 on the server, so hydration never mismatches.
const loadedAt = typeof window === "undefined" ? 0 : Date.now();
const noopSubscribe = () => () => {};

// Client-side navigations use the History API; Next.js dispatches popstate only for
// back/forward, so also poll cheaply on focus-in, which happens before any submit.
function subscribeToNavigation(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  document.addEventListener("focusin", onChange);
  return () => {
    window.removeEventListener("popstate", onChange);
    document.removeEventListener("focusin", onChange);
  };
}

/**
 * Hidden fields every public form carries:
 * - a honeypot that people never see or reach (bots tend to fill it in),
 * - the time the page loaded, to reject instant submissions,
 * - the page the form was sent from.
 */
export function FormGuard() {
  // Read from the browser, not usePathname(): on dynamic routes usePathname makes the
  // whole page (header and footer included) wait for the request when prerendering.
  const pathname = useSyncExternalStore(
    subscribeToNavigation,
    () => window.location.pathname,
    () => "",
  );
  const startedAt = useSyncExternalStore(
    noopSubscribe,
    () => loadedAt,
    () => 0,
  );
  return (
    <>
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Leave this field empty
          <input
            type="text"
            name={HONEYPOT_FIELD}
            tabIndex={-1}
            autoComplete="off"
            defaultValue=""
          />
        </label>
      </div>
      <input type="hidden" name={STARTED_AT_FIELD} value={startedAt} />
      <input type="hidden" name={SOURCE_FIELD} value={pathname} />
    </>
  );
}
