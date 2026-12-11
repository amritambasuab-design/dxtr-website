import { insightsCopy as copy } from "@/content/insights";
import { site } from "@/content/site";
import { absoluteUrl } from "@/lib/seo";
import { getAllPostSummaries, listCategories } from "@/lib/wix/blog";

const escape = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

/** RSS 2.0 feed of the 50 newest published posts. Refreshes with the blog cache. */
export async function GET() {
  const [posts, cats] = await Promise.all([getAllPostSummaries(), listCategories()]);
  const categories = cats.status === "ok" ? cats.data : [];
  const items = (posts.status === "ok" ? posts.data : []).slice(0, 50);
  const feedUrl = absoluteUrl("/insights/rss.xml");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escape(copy.rss.title)}</title>
    <link>${escape(absoluteUrl("/insights"))}</link>
    <description>${escape(copy.rss.description)}</description>
    <language>en-gb</language>
    <copyright>${escape(site.name)}</copyright>
    <atom:link href="${escape(feedUrl)}" rel="self" type="application/rss+xml" />
${items
  .map((p) => {
    const link = absoluteUrl(`/insights/${p.slug}`);
    const cat = categories.filter((c) => p.categoryIds.includes(c.id));
    return `    <item>
      <title>${escape(p.title)}</title>
      <link>${escape(link)}</link>
      <guid isPermaLink="true">${escape(link)}</guid>
      <pubDate>${new Date(p.publishedAt).toUTCString()}</pubDate>
      <description>${escape(p.excerpt)}</description>
${cat.map((c) => `      <category>${escape(c.label)}</category>`).join("\n")}
    </item>`;
  })
  .join("\n")}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
