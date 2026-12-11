import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { ConsentManager } from "@/components/consent/consent-manager";
import { consentCopy } from "@/content/consent";
import { consentScript } from "@/lib/consent/pre-paint";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { JsonLd } from "@/components/seo/json-ld";
import { site } from "@/content/site";
import { fontVariables } from "@/lib/design/fonts";
import { palette, paletteCss } from "@/lib/design/tokens";
import { organizationJsonLd } from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name}: ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_GB",
  },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: palette.ink[950],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en-GB"
      data-accent={site.accent}
      className={fontVariables}
      // consentScript sets data-consent before hydration.
      suppressHydrationWarning
    >
      <head>
        <style>{paletteCss()}</style>
        <script dangerouslySetInnerHTML={{ __html: consentScript(consentCopy.version) }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only z-50 rounded-sm bg-accent px-4 py-2 text-on-accent focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
        >
          {site.ui.skipLink}
        </a>
        <SiteHeader />
        <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
          {children}
        </main>
        <SiteFooter />
        <ConsentManager />
        <JsonLd data={organizationJsonLd()} />
      </body>
    </html>
  );
}
