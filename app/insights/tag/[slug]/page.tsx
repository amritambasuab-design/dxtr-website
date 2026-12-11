import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { InsightsFilters } from "@/components/insights/insights-filters";
import { PostListing } from "@/components/insights/post-listing";
import { PageHero } from "@/components/layout/page-hero";
import { Section } from "@/components/ui/layout";
import { SkeletonGrid } from "@/components/ui/states";
import { insightsCopy as copy } from "@/content/insights";
import { getTagBySlug, listTags } from "@/lib/wix/blog";
import { pageMetadata } from "@/lib/seo";
import { InsightsNewsletter } from "@/components/insights/insights-newsletter";

const PLACEHOLDER = "__none__";

export async function generateStaticParams() {
  const res = await listTags();
  const slugs = res.status === "ok" ? res.data.map((t) => t.slug) : [];
  return slugs.length ? slugs.map((slug) => ({ slug })) : [{ slug: PLACEHOLDER }];
}

export async function generateMetadata({
  params,
}: PageProps<"/insights/tag/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const res = await getTagBySlug(slug);
  const tag = res.status === "ok" ? res.data : null;
  if (!tag) return {};
  return pageMetadata({
    title: copy.archive.tag(tag.label),
    description: copy.seo.description,
    path: `/insights/tag/${slug}`,
    // Tag archives overlap heavily with categories; keep them out of search results.
    noIndex: true,
  });
}

export default async function TagPage({ params, searchParams }: PageProps<"/insights/tag/[slug]">) {
  const { slug } = await params;
  if (slug === PLACEHOLDER) notFound();
  const res = await getTagBySlug(slug);
  if (res.status === "ok" && !res.data) notFound();
  const tag = res.status === "ok" ? res.data : null;
  const label = tag?.label ?? slug;

  return (
    <>
      <PageHero
        crumbs={[
          { name: "Insights", path: "/insights" },
          { name: `#${label}`, path: `/insights/tag/${slug}` },
        ]}
        eyebrow={copy.hero.eyebrow}
        title={copy.archive.tag(label)}
      />
      <Section spacing="none" className="pb-section">
        <Suspense fallback={<div className="h-24 border-y border-line" />}>
          <InsightsFilters activeTag={slug} />
        </Suspense>
        <div className="mt-12">
          <Suspense fallback={<SkeletonGrid count={6} label="Loading articles" />}>
            <PostListing
              searchParams={searchParams}
              basePath={`/insights/tag/${slug}`}
              tagId={tag?.id}
            />
          </Suspense>
        </div>
      </Section>
      <InsightsNewsletter />
    </>
  );
}
