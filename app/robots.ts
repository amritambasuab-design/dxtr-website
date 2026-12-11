import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";

/** Production allows crawling except internal routes; previews and staging block everything. */
export default function robots(): MetadataRoute.Robots {
  const isProduction =
    process.env.VERCEL_ENV === "production" ||
    (!process.env.VERCEL_ENV && process.env.ALLOW_INDEXING === "true");

  if (!isProduction) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/styleguide"] },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
