import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Info } from "lucide-react";
import { ReadingProgress, ShareLinks, TableOfContents } from "@/components/insights/article-chrome";
import { InsightsNewsletter } from "@/components/insights/insights-newsletter";
import { PostCard } from "@/components/insights/post-card";
import { RichContent } from "@/components/insights/rich-content";
import { Breadcrumbs } from "@/components/layout/page-hero";
import { JsonLd } from "@/components/seo/json-ld";
import { CtaBand } from "@/components/ui/cta-band";
import { Section } from "@/components/ui/layout";
import { SkeletonGrid } from "@/components/ui/states";
import { SectionHeader } from "@/components/ui/typography";
import { insightsCopy as copy } from "@/content/insights";
import { site } from "@/content/site";
import { formatDate } from "@/lib/format";
import { extractToc } from "@/lib/insights/toc";
import { absoluteUrl, pageMetadata } from "@/lib/seo";
import {
  getAllPostSummaries,
  getAuthor,
  getPostBySlug,
  getRelatedPosts,
  listCategories,
  listTags,
} from "@/lib/wix/blog";
import type { Post } from "@/lib/wix/types";

const PLACEHOLDER = "__none__";

export async function generateStaticParams() {
  const res = await getAllPostSummaries();
  const slugs = res.status === "ok" ? res.data.map((p) => p.slug) : [];
  return slugs.length ? slugs.map((slug) => ({ slug })) : [{ slug: PLACEHOLDER }];
}

export async function generateMetadata({
  params,
}: PageProps<"/insights/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const res = await getPostBySlug(slug);
  const post = res.status === "ok" ? res.data : null;
  if (!post) return {};
  // SEO settings come from the post's SEO tab in Wix, falling back to its title and excerpt.
  return pageMetadata({
    title: post.seo.title ?? post.title,
    description: post.seo.description ?? post.excerpt,
    path: post.seo.canonical ?? `/insights/${post.slug}`,
    image: post.seo.image ?? post.cover?.src,
    noIndex: post.seo.noIndex,
    type: "article",
    publishedTime: post.publishedAt,
    modifiedTime: post.updatedAt,
  });
}

export default async function PostPage({ params }: PageProps<"/insights/[slug]">) {
  const { slug } = await params;
  if (slug === PLACEHOLDER) notFound();
  const res = await getPostBySlug(slug);
  if (res.status === "error") throw new Error("Article could not be loaded");
  const post = res.data;
  if (!post) notFound();

  const [author, cats, tags] = await Promise.all([
    getAuthor(post.authorId),
    listCategories(),
    listTags(),
  ]);
  const categories = cats.status === "ok" ? cats.data : [];
  const category = categories.find((c) => post.categoryIds.includes(c.id));
  const postTags = tags.status === "ok" ? tags.data.filter((t) => post.tagIds.includes(t.id)) : [];
  const toc = extractToc(post.richContent);
  const url = absoluteUrl(`/insights/${post.slug}`);

  return (
    <>
      <ReadingProgress targetId="article-body" />

      <article aria-labelledby="post-title">
        <header className="pt-10 md:pt-14">
          <div className="container-page">
            <Breadcrumbs
              items={[
                { name: "Insights", path: "/insights" },
                ...(category
                  ? [{ name: category.label, path: `/insights/category/${category.slug}` }]
                  : []),
                { name: post.title, path: `/insights/${post.slug}` },
              ]}
            />
            <div className="mt-10 max-w-4xl md:mt-14">
              <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs tracking-wide text-muted uppercase">
                {category ? (
                  <Link
                    href={`/insights/category/${category.slug}`}
                    className="font-medium text-accent-ink hover:underline"
                  >
                    {category.label}
                  </Link>
                ) : null}
                <span>
                  {copy.post.published}{" "}
                  <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
                </span>
                <span>
                  {post.readingMinutes} {copy.post.minRead}
                </span>
              </p>
              <h1 id="post-title" className="mt-5 font-display text-6xl">
                {post.title}
              </h1>
              <p className="mt-6 max-w-prose text-lg text-muted">{post.excerpt}</p>
              <p className="mt-8 flex items-center gap-3 text-xs">
                <AuthorAvatar name={author.name} photo={author.photo?.src} size={36} />
                <span>
                  {copy.post.writtenBy} <span className="font-medium">{author.name}</span>
                </span>
              </p>
            </div>
          </div>
        </header>

        {post.cover ? (
          <div className="container-page mt-12">
            <Image
              src={post.cover.src}
              alt={post.cover.alt}
              width={post.cover.width}
              height={post.cover.height}
              priority
              sizes="(min-width: 1360px) 1280px, 100vw"
              className="aspect-[21/9] w-full rounded-md object-cover"
            />
          </div>
        ) : null}

        <div className="container-page mt-12 pb-section-sm md:mt-16">
          <div className="grid-page gap-y-12">
            <aside className="col-span-4 md:col-span-8 lg:sticky lg:top-28 lg:col-span-3 lg:self-start">
              <div className="flex flex-col gap-10">
                <TableOfContents items={toc} title={copy.post.contents} />
                <div className="hidden lg:block">
                  <ShareLinks
                    url={url}
                    title={post.title}
                    label={copy.post.share}
                    copyLabel={copy.post.copyLink}
                    copiedLabel={copy.post.copied}
                  />
                </div>
              </div>
            </aside>

            <div
              id="article-body"
              className="col-span-4 md:col-span-8 lg:col-span-7 lg:col-start-5"
            >
              {post.richContent ? (
                <RichContent
                  content={post.richContent}
                  fallbackText={post.contentText ?? post.excerpt}
                />
              ) : (
                <p>{post.contentText}</p>
              )}

              <p className="mt-12 flex gap-3 rounded-md border border-line p-4 text-xs text-muted">
                <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent-ink" />
                {copy.post.disclaimer}
              </p>

              {postTags.length ? (
                <ul className="mt-8 flex flex-wrap gap-2" aria-label="Tags">
                  {postTags.map((t) => (
                    <li key={t.id}>
                      <Link
                        href={`/insights/tag/${t.slug}`}
                        className="inline-flex h-8 items-center rounded-full border border-line-strong px-3 text-xs hover:border-fg"
                      >
                        #{t.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : null}

              <div className="mt-10 lg:hidden">
                <ShareLinks
                  url={url}
                  title={post.title}
                  label={copy.post.share}
                  copyLabel={copy.post.copyLink}
                  copiedLabel={copy.post.copied}
                />
              </div>

              {/* Author box */}
              <div className="mt-12 flex gap-5 border-t border-line-strong pt-8">
                <AuthorAvatar name={author.name} photo={author.photo?.src} size={64} />
                <div>
                  <p className="eyebrow text-muted">{copy.post.writtenBy}</p>
                  <p className="mt-1 text-lg font-medium">{author.name}</p>
                  {author.title ? <p className="text-muted">{author.title}</p> : null}
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>

      <Section tone="alt" labelledBy="related-title" spacing="compact">
        <SectionHeader
          eyebrow={copy.hero.eyebrow}
          title={copy.post.related}
          id="related-title"
          size="sm"
          className="mb-10"
        />
        <Suspense fallback={<SkeletonGrid count={3} />}>
          <RelatedPosts post={post} />
        </Suspense>
      </Section>

      <CtaBand {...copy.post.cta} />
      <InsightsNewsletter />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.excerpt,
          datePublished: post.publishedAt,
          dateModified: post.updatedAt ?? post.publishedAt,
          mainEntityOfPage: url,
          url,
          ...(post.cover ? { image: [post.cover.src] } : {}),
          author: {
            "@type": author.id === "dxtr-editorial" ? "Organization" : "Person",
            name: author.name,
          },
          publisher: {
            "@type": "Organization",
            name: site.name,
            logo: { "@type": "ImageObject", url: absoluteUrl("/icon.svg") },
          },
        }}
      />
    </>
  );
}

async function RelatedPosts({ post }: { post: Post }) {
  const [res, cats] = await Promise.all([getRelatedPosts(post), listCategories()]);
  if (res.status !== "ok" || res.data.length === 0) return null;
  const categories = cats.status === "ok" ? cats.data : [];
  return (
    <ul className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {res.data.map((p) => (
        <li key={p.id} className="flex">
          <PostCard post={p} categories={categories} className="w-full" />
        </li>
      ))}
    </ul>
  );
}

function AuthorAvatar({ name, photo, size }: { name: string; photo?: string; size: number }) {
  if (photo) {
    return (
      <Image
        src={photo}
        alt=""
        width={size}
        height={size}
        className="shrink-0 rounded-full object-cover"
        style={{ width: size, height: size }}
      />
    );
  }
  const initials = name
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  return (
    <span
      aria-hidden="true"
      className="grid shrink-0 place-items-center rounded-full bg-ink font-medium text-paper"
      style={{ width: size, height: size, fontSize: size * 0.36 }}
    >
      {initials}
    </span>
  );
}
