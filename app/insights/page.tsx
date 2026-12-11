import type { Metadata } from "next";
import { Suspense } from "react";
import { InsightsFilters } from "@/components/insights/insights-filters";
import { InsightsNewsletter } from "@/components/insights/insights-newsletter";
import { PostListing } from "@/components/insights/post-listing";
import { PageHero } from "@/components/layout/page-hero";
import { Section } from "@/components/ui/layout";
import { SkeletonGrid } from "@/components/ui/states";
import { insightsCopy as copy } from "@/content/insights";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMetadata({ ...copy.seo, path: "/insights" }),
  alternates: {
    canonical: "/insights",
    types: { "application/rss+xml": [{ url: "/insights/rss.xml", title: copy.rss.title }] },
  },
};

export default function InsightsPage({ searchParams }: PageProps<"/insights">) {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Insights", path: "/insights" }]}
        eyebrow={copy.hero.eyebrow}
        title={copy.hero.title}
        lead={copy.hero.lead}
      />
      <Section spacing="none" className="pb-section">
        <Suspense fallback={<div className="h-24 border-y border-line" />}>
          <InsightsFilters />
        </Suspense>
        <div className="mt-12">
          <Suspense fallback={<SkeletonGrid count={6} label="Loading articles" />}>
            <PostListing searchParams={searchParams} basePath="/insights" showFeatured />
          </Suspense>
        </div>
      </Section>
      <InsightsNewsletter />
    </>
  );
}
