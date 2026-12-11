import type { MetadataRoute } from "next";
import { cacheLife, cacheTag } from "next/cache";
import { containsPlaceholder } from "@/components/ui/placeholder";
import { services } from "@/content/services";
import { absoluteUrl } from "@/lib/seo";
import { getAllPostSummaries, listCategories } from "@/lib/wix/blog";
import { listJobs } from "@/lib/wix/cms";
import { wixTags } from "@/lib/wix/cache-tags";

const staticPaths = [
  "/",
  "/services",
  "/india-entry-journey",
  "/who-we-serve",
  "/insights",
  "/about",
  "/careers",
  "/contact",
  "/book-a-consultation",
  "/privacy",
  "/cookies",
  "/terms",
  "/disclaimer",
  "/accessibility",
];

/**
 * Sitemap of indexable pages. Blog posts and roles come from Wix and refresh
 * with the same cache tags as the pages. Demo and placeholder content is left out.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";
  cacheLife("wixContent");
  cacheTag(wixTags.posts, wixTags.categories);

  const [posts, categories, jobs] = await Promise.all([
    getAllPostSummaries(),
    listCategories(),
    listJobs(),
  ]);

  return [
    ...staticPaths.map((p) => ({ url: absoluteUrl(p) })),
    ...services.map((s) => ({ url: absoluteUrl(`/services/${s.slug}`) })),
    ...(posts.status === "ok" ? posts.data : [])
      .filter((p) => !containsPlaceholder(p.title))
      .map((p) => ({
        url: absoluteUrl(`/insights/${p.slug}`),
        lastModified: p.updatedAt ?? p.publishedAt,
      })),
    ...(categories.status === "ok" ? categories.data : [])
      .filter((c) => !c.seo.noIndex && c.postCount > 0)
      .map((c) => ({ url: absoluteUrl(`/insights/category/${c.slug}`) })),
    ...(jobs.status === "ok" ? jobs.data : [])
      .filter((j) => !containsPlaceholder(j.title))
      .map((j) => ({ url: absoluteUrl(`/careers/${j.slug}`) })),
  ];
}
