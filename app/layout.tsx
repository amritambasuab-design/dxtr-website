import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { site } from "@/content/site";
import { fontVariables } from "@/lib/design/fonts";
import { palette, paletteCss } from "@/lib/design/tokens";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name}: ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
};

export const viewport: Viewport = {
  themeColor: palette.ink[950],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-GB" data-accent={site.accent} className={fontVariables}>
      <head>
        <style>{paletteCss()}</style>
      </head>
      <body className="min-h-dvh">
        <a
          href="#main"
          className="sr-only z-50 rounded-sm bg-accent px-4 py-2 text-on-accent focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
        >
          {site.ui.skipLink}
        </a>
        {children}
      </body>
    </html>
  );
}
