import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { InsightsFilters } from "@/components/insights/insights-filters";
import { PostListing } from "@/components/insights/post-listing";
import { PageHero } from "@/components/layout/page-hero";
import { Section } from "@/components/ui/layout";
import { SkeletonGrid } from "@/components/ui/states";
import { insightsCopy as copy } from "@/content/insights";
import { getCategoryBySlug, listCategories } from "@/lib/wix/blog";
import { pageMetadata } from "@/lib/seo";
import { InsightsNewsletter } from "@/components/insights/insights-newsletter";

const PLACEHOLDER = "__none__";

export async function generateStaticParams() {
  const res = await listCategories();
  const slugs = res.status === "ok" ? res.data.map((c) => c.slug) : [];
  return slugs.length ? slugs.map((slug) => ({ slug })) : [{ slug: PLACEHOLDER }];
}

export async function generateMetadata({
  params,
}: PageProps<"/insights/category/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const res = await getCategoryBySlug(slug);
  const cat = res.status === "ok" ? res.data : null;
  if (!cat) return {};
  return pageMetadata({
    title: cat.seo.title ?? copy.archive.category(cat.label),
    description: cat.seo.description ?? cat.description ?? copy.seo.description,
    path: `/insights/category/${slug}`,
    noIndex: cat.seo.noIndex,
  });
}

export default async function CategoryPage({
  params,
  searchParams,
}: PageProps<"/insights/category/[slug]">) {
  const { slug } = await params;
  if (slug === PLACEHOLDER) notFound();
  const res = await getCategoryBySlug(slug);
  if (res.status === "ok" && !res.data) notFound();
  const cat = res.status === "ok" ? res.data : null;
  const label = cat?.label ?? slug;

  return (
    <>
      <PageHero
        crumbs={[
          { name: "Insights", path: "/insights" },
          { name: label, path: `/insights/category/${slug}` },
        ]}
        eyebrow={copy.hero.eyebrow}
        title={copy.archive.category(label)}
        lead={cat?.description}
      />
      <Section spacing="none" className="pb-section">
        <Suspense fallback={<div className="h-24 border-y border-line" />}>
          <InsightsFilters activeCategory={slug} />
        </Suspense>
        <div className="mt-12">
          <Suspense fallback={<SkeletonGrid count={6} label="Loading articles" />}>
            <PostListing
              searchParams={searchParams}
              basePath={`/insights/category/${slug}`}
              categoryId={cat?.id}
            />
          </Suspense>
        </div>
      </Section>
      <InsightsNewsletter />
    </>
  );
}
