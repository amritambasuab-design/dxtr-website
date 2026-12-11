"use client";

import Link from "next/link";
import Script from "next/script";
import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { Cookie, X } from "lucide-react";
import { buttonClasses } from "@/components/ui/button";
import { consentCopy as copy } from "@/content/consent";
import { getConsentSnapshot, saveConsent, subscribeConsent } from "@/lib/consent/store";
import { cn } from "@/lib/cn";

export const OPEN_COOKIE_SETTINGS = "dxtr:open-cookie-settings";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

/**
 * Cookie banner, settings dialog and consent-gated Google Analytics.
 * - The banner's three choices share one button style (equal prominence).
 * - Google Analytics loads only after analytics consent; withdrawing consent
 *   disables it and deletes its cookies.
 */
export function ConsentManager() {
  // undefined: not known yet (server render), null: no valid choice, else the saved choice.
  const consent = useSyncExternalStore(
    subscribeConsent,
    () => getConsentSnapshot(copy.version),
    () => undefined,
  );
  const dialog = useRef<HTMLDialogElement>(null);
  const [draftAnalytics, setDraftAnalytics] = useState(false);
  const titleId = useId();
  const bannerTitleId = useId();

  useEffect(() => {
    const open = () => {
      setDraftAnalytics(getConsentSnapshot(copy.version)?.analytics ?? false);
      dialog.current?.showModal();
    };
    window.addEventListener(OPEN_COOKIE_SETTINGS, open);
    return () => window.removeEventListener(OPEN_COOKIE_SETTINGS, open);
  }, []);

  // Honour withdrawal immediately, even if gtag has already loaded.
  useEffect(() => {
    if (!GA_ID) return;
    (window as unknown as Record<string, unknown>)[`ga-disable-${GA_ID}`] = !consent?.analytics;
  }, [consent]);

  const choose = (analytics: boolean) => {
    saveConsent(copy.version, analytics);
    dialog.current?.close();
  };

  const choiceButton = buttonClasses("secondary", "md", "flex-1 sm:flex-none");

  return (
    <>
      {/* Rendered in the server HTML too (consent undefined), so it paints with the page;
          the pre-paint script hides it for visitors who have already chosen. */}
      {consent === null || consent === undefined ? (
        <section
          data-consent-banner=""
          aria-labelledby={bannerTitleId}
          data-tone="dark"
          className="fixed inset-x-3 bottom-3 z-50 rounded-lg border border-line p-5 shadow-lg sm:inset-x-auto sm:right-5 sm:bottom-5 sm:max-w-[34rem] md:p-6"
        >
          <div className="flex items-start gap-3">
            <Cookie
              aria-hidden="true"
              className="mt-0.5 size-5 shrink-0 text-accent-ink"
              strokeWidth={1.5}
            />
            <div>
              <h2 id={bannerTitleId} className="font-medium">
                {copy.banner.title}
              </h2>
              <p className="mt-2 text-xs text-muted">
                {copy.banner.body}{" "}
                <Link
                  href={copy.banner.policyLink.href}
                  className="text-fg underline underline-offset-4"
                >
                  {copy.banner.policyLink.label}
                </Link>
                .
              </p>
            </div>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            <button type="button" className={choiceButton} onClick={() => choose(true)}>
              {copy.banner.acceptAll}
            </button>
            <button type="button" className={choiceButton} onClick={() => choose(false)}>
              {copy.banner.rejectAll}
            </button>
            <button
              type="button"
              className={choiceButton}
              onClick={() => window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS))}
            >
              {copy.banner.preferences}
            </button>
          </div>
        </section>
      ) : null}

      <dialog
        ref={dialog}
        aria-labelledby={titleId}
        data-tone="light"
        className="m-auto w-[min(36rem,calc(100%-1.5rem))] rounded-lg bg-raised p-0 text-fg shadow-lg backdrop:bg-ink/50"
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
      >
        <div className="flex items-center justify-between border-b border-line px-6 py-4">
          <h2 id={titleId} className="text-xl font-medium">
            {copy.dialog.title}
          </h2>
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            className="inline-flex size-10 items-center justify-center rounded-full hover:bg-fg/[0.06]"
          >
            <X aria-hidden="true" className="size-5" />
            <span className="sr-only">{copy.dialog.close}</span>
          </button>
        </div>
        <div className="px-6 py-5">
          <p className="text-muted">{copy.dialog.intro}</p>
          <ul className="mt-5 flex flex-col gap-3">
            {copy.dialog.categories.map((c) => {
              const inputId = `${titleId}-${c.id}`;
              const checked = c.locked ? true : draftAnalytics;
              return (
                <li key={c.id} className="rounded-md border border-line p-4">
                  <div className="flex items-center justify-between gap-4">
                    <label htmlFor={inputId} className="font-medium">
                      {c.title}
                    </label>
                    {c.locked ? (
                      <span className="text-xs text-muted">{c.lockedLabel}</span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <span aria-hidden="true" className="text-xs text-muted">
                          {checked ? copy.dialog.on : copy.dialog.off}
                        </span>
                        <input
                          id={inputId}
                          type="checkbox"
                          role="switch"
                          checked={checked}
                          onChange={(e) => setDraftAnalytics(e.target.checked)}
                          aria-describedby={`${inputId}-desc`}
                          className={cn(
                            "relative h-6 w-11 cursor-pointer appearance-none rounded-full border border-line-strong bg-surface-alt transition-colors",
                            "before:absolute before:top-0.5 before:left-0.5 before:size-[1.1rem] before:rounded-full before:bg-fg/70 before:transition-transform before:content-['']",
                            "checked:border-accent checked:bg-accent checked:before:translate-x-5 checked:before:bg-on-accent",
                          )}
                        />
                      </span>
                    )}
                  </div>
                  <p id={`${inputId}-desc`} className="mt-2 text-xs text-muted">
                    {c.body}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="flex flex-wrap gap-2 border-t border-line px-6 py-4">
          <button type="button" className={choiceButton} onClick={() => choose(true)}>
            {copy.dialog.acceptAll}
          </button>
          <button type="button" className={choiceButton} onClick={() => choose(false)}>
            {copy.dialog.rejectAll}
          </button>
          <button
            type="button"
            className={buttonClasses("primary", "md", "flex-1 sm:ml-auto sm:flex-none")}
            onClick={() => choose(draftAnalytics)}
          >
            {copy.dialog.save}
          </button>
        </div>
      </dialog>

      {GA_ID && consent?.analytics ? (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`}
            strategy="afterInteractive"
          />
          <Script id="ga-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config',${JSON.stringify(GA_ID)},{anonymize_ip:true});`}
          </Script>
        </>
      ) : null}
    </>
  );
}

/** Footer and cookie-policy button that reopens the settings dialog. */
export function CookieSettingsButton({ className, label }: { className?: string; label: string }) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS))}
    >
      {label}
    </button>
  );
}
