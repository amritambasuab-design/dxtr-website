"use client";

import { errorCopy } from "@/content/errors";
import { palette } from "@/lib/design/tokens";
import "./globals.css";

/** Last-resort error page, used when the root layout itself fails. Keeps its own markup. */
export default function GlobalError({ retry }: { error: unknown; retry: () => void }) {
  const c = errorCopy.error;
  return (
    <html lang="en-GB">
      {/* The root layout's palette variables are not available here, so colours are set directly. */}
      <body
        className="grid min-h-dvh place-items-center p-6"
        style={{ background: palette.ink[950], color: palette.stone.paper }}
      >
        <main className="max-w-lg" role="alert">
          <p className="eyebrow">{c.eyebrow}</p>
          <h1 className="mt-4 text-4xl">{c.title}</h1>
          <p className="mt-4">{c.body}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <button
              type="button"
              onClick={() => retry()}
              className="rounded-full border border-current px-5 py-2.5 font-medium"
            >
              {c.retry}
            </button>
            {/* A plain anchor forces a full reload, which is what a broken root layout needs. */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a href="/" className="px-5 py-2.5 underline underline-offset-4">
              {c.home}
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
