import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EmptyState, ErrorState } from "@/components/ui/states";
import { insightsCopy as copy } from "@/content/insights";
import { getFeaturedPost, listCategories, listPosts, searchPosts } from "@/lib/wix/blog";
import { cn } from "@/lib/cn";
import { PostCard } from "./post-card";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

/**
 * The article grid for /insights and its archives. Reads ?page and ?q, so it
 * renders inside a Suspense boundary while the rest of the page stays static.
 */
export async function PostListing({
  searchParams,
  basePath,
  categoryId,
  tagId,
  showFeatured = false,
}: {
  searchParams: SearchParams;
  basePath: string;
  categoryId?: string;
  tagId?: string;
  showFeatured?: boolean;
}) {
  const sp = await searchParams;
  const q = (first(sp.q) ?? "").trim().slice(0, 100);
  const page = Math.max(1, Number.parseInt(first(sp.page) ?? "1", 10) || 1);

  const featuredRes = showFeatured && !q && page === 1 ? await getFeaturedPost() : null;
  const featured = featuredRes?.status === "ok" ? featuredRes.data : null;

  const [res, cats] = await Promise.all([
    q ? searchPosts(q, { page }) : listPosts({ page, categoryId, tagId }),
    listCategories(),
  ]);
  const categories = cats.status === "ok" ? cats.data : [];

  if (res.status === "error") {
    return <ErrorState title={copy.error.title}>{copy.error.body}</ErrorState>;
  }

  const posts = res.data.posts.filter((p) => p.id !== featured?.id);

  return (
    <div className="flex flex-col gap-10">
      {q ? (
        <div className="flex flex-wrap items-center justify-between gap-4" role="status">
          <p className="text-lg">{copy.results(res.data.total, q)}</p>
          <Button href={basePath} variant="link" icon="none">
            {copy.filters.clear}
          </Button>
        </div>
      ) : null}

      {featured ? (
        <section aria-labelledby="featured-label">
          <p id="featured-label" className="mb-4 eyebrow text-accent-ink">
            {copy.featured}
          </p>
          <PostCard
            post={featured}
            categories={categories}
            variant="feature"
            headingLevel={2}
            priority
          />
        </section>
      ) : null}

      {posts.length === 0 && !featured ? (
        <EmptyState
          title={copy.empty.title}
          action={
            <Button href="/insights" variant="secondary">
              {copy.empty.reset}
            </Button>
          }
        >
          {copy.empty.body}
        </EmptyState>
      ) : (
        <ul className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {posts.map((p) => (
            <li key={p.id} className="flex">
              <PostCard
                post={p}
                categories={categories}
                headingLevel={featured ? 3 : 2}
                className="w-full"
              />
            </li>
          ))}
        </ul>
      )}

      <Pagination page={res.data.page} pageCount={res.data.pageCount} basePath={basePath} q={q} />
    </div>
  );
}

function Pagination({
  page,
  pageCount,
  basePath,
  q,
}: {
  page: number;
  pageCount: number;
  basePath: string;
  q: string;
}) {
  if (pageCount <= 1) return null;
  const href = (n: number) => {
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (n > 1) params.set("page", String(n));
    const s = params.toString();
    return s ? `${basePath}?${s}` : basePath;
  };
  const item =
    "inline-flex h-10 min-w-10 items-center justify-center gap-1 rounded-full border px-3 text-xs font-medium";

  return (
    <nav aria-label={copy.pagination.label} className="flex justify-center">
      <ul className="flex flex-wrap items-center gap-2">
        <li>
          {page > 1 ? (
            <Link
              href={href(page - 1)}
              rel="prev"
              className={cn(item, "border-line-strong hover:border-fg")}
            >
              <ChevronLeft aria-hidden="true" className="size-4" />
              {copy.pagination.previous}
            </Link>
          ) : null}
        </li>
        {Array.from({ length: pageCount }, (_, i) => i + 1).map((n) => (
          <li key={n}>
            <Link
              href={href(n)}
              aria-current={n === page ? "page" : undefined}
              aria-label={`${copy.pagination.page} ${n}`}
              className={cn(
                item,
                n === page ? "border-fg bg-fg text-surface" : "border-line-strong hover:border-fg",
              )}
            >
              {n}
            </Link>
          </li>
        ))}
        <li>
          {page < pageCount ? (
            <Link
              href={href(page + 1)}
              rel="next"
              className={cn(item, "border-line-strong hover:border-fg")}
            >
              {copy.pagination.next}
              <ChevronRight aria-hidden="true" className="size-4" />
            </Link>
          ) : null}
        </li>
      </ul>
    </nav>
  );
}
