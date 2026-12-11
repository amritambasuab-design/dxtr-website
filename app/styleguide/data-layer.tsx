import { Suspense } from "react";
import { Badge, EmptyState, ErrorState, SkeletonGrid } from "@/components/ui";
import {
  getAuthor,
  getFeaturedPost,
  listCategories,
  listPosts,
  listTags,
  searchPosts,
} from "@/lib/wix/blog";
import { listJobs, listOffices, listPartners } from "@/lib/wix/cms";
import type { DataResult } from "@/lib/wix/types";

/*
 * Internal diagnostics for the Wix data layer, shown on /styleguide.
 * Confirms each read function returns data (mock or live) and shows the
 * standard loading, empty and error states.
 */

function Source({ result }: { result: DataResult<unknown> }) {
  if (result.status === "error") return <Badge className="border-error text-error">error</Badge>;
  return <Badge variant={result.source === "wix" ? "solid" : "outline"}>{result.source}</Badge>;
}

function Row({
  label,
  result,
  children,
}: {
  label: string;
  result: DataResult<unknown>;
  children: React.ReactNode;
}) {
  return (
    <div className="grid gap-2 border-b border-line py-4 md:grid-cols-[14rem_1fr]">
      <div className="flex items-center gap-3">
        <code className="font-mono text-xs">{label}</code>
        <Source result={result} />
      </div>
      <div className="text-muted">{result.status === "error" ? result.message : children}</div>
    </div>
  );
}

async function Diagnostics() {
  const [posts, featured, cats, tags, search, jobs, offices, partners] = await Promise.all([
    listPosts({ page: 1, pageSize: 4 }),
    getFeaturedPost(),
    listCategories(),
    listTags(),
    searchPosts("hiring"),
    listJobs(),
    listOffices(),
    listPartners(),
  ]);
  const author = await getAuthor(posts.status === "ok" ? posts.data.posts[0]?.authorId : undefined);

  return (
    <div className="border-t border-line">
      <Row label="listPosts(page 1)" result={posts}>
        {posts.status === "ok" &&
          `${posts.data.total} posts, ${posts.data.pageCount} pages. First: ${posts.data.posts[0]?.title ?? "none"}`}
      </Row>
      <Row label="getFeaturedPost()" result={featured}>
        {featured.status === "ok" && (featured.data?.title ?? "none")}
      </Row>
      <Row
        label="getAuthor()"
        result={{
          status: "ok",
          data: author,
          source: posts.status === "ok" ? posts.source : "mock",
        }}
      >
        {author.name}
      </Row>
      <Row label="listCategories()" result={cats}>
        {cats.status === "ok" && cats.data.map((c) => `${c.label} (${c.postCount})`).join(", ")}
      </Row>
      <Row label="listTags()" result={tags}>
        {tags.status === "ok" && tags.data.map((t) => t.label).join(", ")}
      </Row>
      <Row label='searchPosts("hiring")' result={search}>
        {search.status === "ok" && `${search.data.total} match(es)`}
      </Row>
      <Row label="listJobs()" result={jobs}>
        {jobs.status === "ok" && jobs.data.map((j) => j.title).join(", ")}
      </Row>
      <Row label="listOffices()" result={offices}>
        {offices.status === "ok" && offices.data.map((o) => `${o.name}, ${o.city}`).join("; ")}
      </Row>
      <Row label="listPartners()" result={partners}>
        {partners.status === "ok" && `${partners.data.length} logos`}
      </Row>
    </div>
  );
}

export function DataLayerDemo() {
  return (
    <div className="grid gap-10">
      <Suspense fallback={<SkeletonGrid count={2} label="Loading data layer" />}>
        <Diagnostics />
      </Suspense>
      <div className="grid gap-5 md:grid-cols-2">
        <EmptyState title="No articles in this category yet">
          Shown when a Wix query succeeds but returns nothing.
        </EmptyState>
        <ErrorState title="Articles could not be loaded">
          Shown when Wix is configured but a request fails. Details go to the server log only.
        </ErrorState>
      </div>
      <div>
        <p className="mb-3 eyebrow text-muted">Loading state</p>
        <SkeletonGrid count={3} />
      </div>
    </div>
  );
}
