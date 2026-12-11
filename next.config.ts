import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

/*
 * Content Security Policy.
 * A static policy (no nonces) keeps pages statically rendered and cacheable,
 * which a nonce-based policy would rule out (Next.js docs: nonces require
 * dynamic rendering of every page). The trade-off is 'unsafe-inline' for
 * scripts, needed for Next.js's inline bootstrap scripts. Everything else is
 * locked to this origin plus the named Wix and Google Analytics hosts.
 */
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} https://www.googletagmanager.com`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://static.wixstatic.com https://*.wixstatic.com https://www.googletagmanager.com https://*.google-analytics.com",
  "media-src 'self' https://video.wixstatic.com https://static.wixstatic.com",
  "font-src 'self'",
  "connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com",
  // Video embeds that Wix Blog authors can add to posts.
  "frame-src https://www.youtube-nocookie.com https://www.youtube.com https://player.vimeo.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()",
  },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,

  // Cache Components: data functions in lib/wix use "use cache" + cacheTag + cacheLife.
  cacheComponents: true,
  cacheLife: {
    // Blog content: refresh in the background every 5 minutes. Publishing in Wix
    // shows up within that window even without the on-demand webhook.
    wixContent: { stale: 300, revalidate: 300, expire: 60 * 60 * 24 * 7 },
    // CMS collections (jobs, offices, partners) change less often.
    wixCms: { stale: 300, revalidate: 900, expire: 60 * 60 * 24 * 7 },
  },

  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { protocol: "https", hostname: "static.wixstatic.com" },
      { protocol: "https", hostname: "video.wixstatic.com" },
    ],
  },

  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
};

export default nextConfig;
