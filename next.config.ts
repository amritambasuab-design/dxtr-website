import type { NextConfig } from "next";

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
  // Security headers and CSP are added in the layout-shell phase.
};

export default nextConfig;
