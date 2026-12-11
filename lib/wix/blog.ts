import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import type { categories as wixCategories, posts as wixPosts } from "@wix/blog";
import { wixTags } from "./cache-tags";
import { getReadClient } from "./client";
import { toImage } from "./media";
import { mockAuthors, mockCategories, mockPosts, mockTags } from "./mocks/blog";
import { readWix } from "./result";
import type {
  Author,
  BlogCategory,
  BlogTag,
  DataResult,
  Post,
  PostList,
  PostListParams,
  PostSummary,
  RichContentDoc,
  SeoMeta,
} from "./types";

/*
 * Wix Blog data layer.
 * - Only published posts are ever read: the Posts API serves published posts;
 *   drafts live in the separate Draft Posts API, which this site never calls.
 * - Cached fetchers ("use cache") throw on failure; exported functions wrap them
 *   with readWix() for mock fallback and error states.
 */

export const DEFAULT_PAGE_SIZE = 9;
const MAX_LIST = 100;
const DEFAULT_AUTHOR: Author = { id: "dxtr-editorial", name: "DXTR Editorial" };

/* ------------------------------------------------------------------ */
/* Mapping                                                             */
/* ------------------------------------------------------------------ */

type WixSeo = {
  tags?: {
    type?: string;
    props?: Record<string, unknown> | null;
    children?: string;
    disabled?: boolean;
  }[];
};

function seoFrom(seoData: WixSeo | undefined): SeoMeta {
  const seo: SeoMeta = {};
  for (const tag of seoData?.tags ?? []) {
    if (tag.disabled) continue;
    const props = tag.props ?? {};
    if (tag.type === "title" && tag.children) seo.title = tag.children;
    if (tag.type === "meta") {
      const key = String(props.name ?? props.property ?? "");
      const content = typeof props.content === "string" ? props.content : undefined;
      if (!content) continue;
      if (key === "description") seo.description = content;
      if (key === "og:image") seo.image = content;
      if (key === "robots" && /noindex/i.test(content)) seo.noIndex = true;
    }
    if (tag.type === "link" && props.rel === "canonical" && typeof props.href === "string") {
      seo.canonical = props.href;
    }
  }
  return seo;
}

const iso = (d: Date | string | null | undefined) => (d ? new Date(d).toISOString() : undefined);

function coverOf(p: wixPosts.Post): PostSummary["cover"] {
  const alt = p.media?.altText ?? p.title ?? "";
  return (
    toImage(p.media?.wixMedia?.image, alt) ??
    toImage(p.media?.embedMedia?.thumbnail?.url, alt) ??
    toImage(p.heroImage, alt)
  );
}

function toSummary(p: wixPosts.Post): PostSummary {
  return {
    id: p._id ?? "",
    slug: p.slug ?? "",
    title: p.title ?? "",
    excerpt: p.excerpt ?? "",
    publishedAt: iso(p.firstPublishedDate) ?? new Date(0).toISOString(),
    updatedAt: iso(p.lastPublishedDate),
    readingMinutes: Math.max(1, p.minutesToRead ?? 1),
    featured: Boolean(p.featured),
    pinned: Boolean(p.pinned),
    categoryIds: p.categoryIds ?? [],
    tagIds: p.tagIds ?? [],
    authorId: p.memberId,
    cover: coverOf(p),
  };
}

function toPost(p: wixPosts.Post): Post {
  return {
    ...toSummary(p),
    // Round-trip through JSON so the Ricos document is plain data for the client viewer.
    richContent: p.richContent
      ? (JSON.parse(JSON.stringify(p.richContent)) as RichContentDoc)
      : undefined,
    contentText: p.contentText ?? undefined,
    relatedPostIds: p.relatedPostIds ?? [],
    seo: seoFrom(p.seoData),
  };
}

function toCategory(c: wixCategories.Category): BlogCategory {
  return {
    id: c._id ?? "",
    slug: c.slug ?? "",
    label: c.label ?? "",
    title: c.title || c.label || "",
    description: c.description ?? undefined,
    postCount: c.postCount ?? 0,
    cover: toImage(c.coverImage, c.label),
    seo: seoFrom(c.seoData),
  };
}

const summaryOf = ({
  richContent: _r,
  contentText: _c,
  relatedPostIds: _rel,
  seo: _s,
  ...s
}: Post): PostSummary => s;

/* ------------------------------------------------------------------ */
/* Cached fetchers (live Wix only)                                     */
/* ------------------------------------------------------------------ */

async function fetchPostList(
  params: Required<Pick<PostListParams, "page" | "pageSize">> & PostListParams,
): Promise<PostList> {
  "use cache";
  cacheLife("wixContent");
  cacheTag(wixTags.posts);
  const res = await getReadClient().posts.listPosts({
    paging: { offset: (params.page - 1) * params.pageSize, limit: params.pageSize },
    categoryIds: params.categoryId ? [params.categoryId] : undefined,
    tagIds: params.tagId ? [params.tagId] : undefined,
    featured: params.featured,
  });
  const total = res.metaData?.total ?? 0;
  return {
    posts: (res.posts ?? []).map(toSummary),
    total,
    page: params.page,
    pageSize: params.pageSize,
    pageCount: Math.max(1, Math.ceil(total / params.pageSize)),
  };
}

async function fetchAllSummaries(): Promise<PostSummary[]> {
  "use cache";
  cacheLife("wixContent");
  cacheTag(wixTags.posts);
  const client = getReadClient();
  const all: PostSummary[] = [];
  for (let offset = 0; offset < 1000; offset += MAX_LIST) {
    const res = await client.posts.listPosts({ paging: { offset, limit: MAX_LIST } });
    const page = res.posts ?? [];
    all.push(...page.map(toSummary));
    if (page.length < MAX_LIST) break;
  }
  return all;
}

async function fetchPostBySlug(slug: string): Promise<Post | null> {
  "use cache";
  cacheLife("wixContent");
  cacheTag(wixTags.posts);
  try {
    const res = await getReadClient().posts.getPostBySlug(slug, {
      fieldsets: ["RICH_CONTENT", "SEO", "CONTENT_TEXT", "URL"],
    });
    return res.post ? toPost(res.post) : null;
  } catch (error) {
    if (isNotFound(error)) return null;
    throw error;
  }
}

async function fetchPostsByIds(ids: string[]): Promise<PostSummary[]> {
  "use cache";
  cacheLife("wixContent");
  cacheTag(wixTags.posts);
  if (ids.length === 0) return [];
  const res = await getReadClient().posts.queryPosts().hasSome("_id", ids).limit(ids.length).find();
  return res.items.map(toSummary);
}

async function fetchCategories(): Promise<BlogCategory[]> {
  "use cache";
  cacheLife("wixContent");
  cacheTag(wixTags.categories);
  const res = await getReadClient().categories.listCategories({
    paging: { limit: MAX_LIST },
    fieldsets: ["SEO"],
  });
  return (res.categories ?? []).map(toCategory);
}

async function fetchTags(): Promise<BlogTag[]> {
  "use cache";
  cacheLife("wixContent");
  cacheTag(wixTags.tags);
  const res = await getReadClient()
    .tags.queryTags()
    .descending("publishedPostCount")
    .limit(MAX_LIST)
    .find();
  return res.items
    .filter((t) => (t.publishedPostCount ?? 0) > 0)
    .map((t) => ({
      id: t._id ?? "",
      slug: t.slug ?? "",
      label: t.label ?? "",
      postCount: t.publishedPostCount ?? 0,
    }));
}

async function fetchAuthor(memberId: string): Promise<Author | null> {
  "use cache";
  cacheLife("wixCms");
  cacheTag(wixTags.authors);
  try {
    const m = await getReadClient().members.getMember(memberId, { fieldsets: ["PUBLIC"] });
    const name = m.profile?.nickname?.trim();
    if (!name) return null;
    return {
      id: memberId,
      name,
      slug: m.profile?.slug ?? undefined,
      title: m.profile?.title ?? undefined,
      photo: toImage(m.profile?.photo?.url, name),
    };
  } catch {
    // Private member profiles are not visible to the visitor role: fall back to the default author.
    return null;
  }
}

function isNotFound(error: unknown): boolean {
  const e = error as {
    details?: { httpStatus?: number; applicationError?: { code?: string } };
    httpStatus?: number;
    message?: string;
  };
  return (
    e?.details?.httpStatus === 404 ||
    e?.httpStatus === 404 ||
    /not.?found|404/i.test(e?.details?.applicationError?.code ?? e?.message ?? "")
  );
}

/* ------------------------------------------------------------------ */
/* Mock implementations                                                */
/* ------------------------------------------------------------------ */

function mockList(params: PostListParams): PostList {
  const page = Math.max(1, params.page ?? 1);
  const pageSize = params.pageSize ?? DEFAULT_PAGE_SIZE;
  const filtered = mockPosts
    .filter((p) => !params.categoryId || p.categoryIds.includes(params.categoryId))
    .filter((p) => !params.tagId || p.tagIds.includes(params.tagId))
    .filter((p) => !params.featured || p.featured);
  return {
    posts: filtered.slice((page - 1) * pageSize, page * pageSize).map(summaryOf),
    total: filtered.length,
    page,
    pageSize,
    pageCount: Math.max(1, Math.ceil(filtered.length / pageSize)),
  };
}

/* ------------------------------------------------------------------ */
/* Public API                                                          */
/* ------------------------------------------------------------------ */

export function listPosts(params: PostListParams = {}): Promise<DataResult<PostList>> {
  const page = Math.max(1, Math.floor(params.page ?? 1));
  const pageSize = Math.min(MAX_LIST, params.pageSize ?? DEFAULT_PAGE_SIZE);
  return readWix(
    "listPosts",
    () => fetchPostList({ ...params, page, pageSize }),
    () => mockList({ ...params, page, pageSize }),
  );
}

export async function getLatestPosts(count = 3): Promise<DataResult<PostSummary[]>> {
  const res = await listPosts({ pageSize: count });
  return res.status === "ok" ? { ...res, data: res.data.posts } : res;
}

/** The newest featured post, or the newest post if none is featured. */
export async function getFeaturedPost(): Promise<DataResult<PostSummary | null>> {
  const featured = await listPosts({ featured: true, pageSize: 1 });
  if (featured.status === "ok" && featured.data.posts[0]) {
    return { ...featured, data: featured.data.posts[0] };
  }
  const latest = await listPosts({ pageSize: 1 });
  return latest.status === "ok" ? { ...latest, data: latest.data.posts[0] ?? null } : latest;
}

export function getPostBySlug(slug: string): Promise<DataResult<Post | null>> {
  return readWix(
    "getPostBySlug",
    () => fetchPostBySlug(slug),
    () => mockPosts.find((p) => p.slug === slug) ?? null,
  );
}

/** Every published post summary (capped at 1,000). For search, the sitemap and RSS. */
export function getAllPostSummaries(): Promise<DataResult<PostSummary[]>> {
  return readWix("getAllPostSummaries", fetchAllSummaries, () => mockPosts.map(summaryOf));
}

/** Related posts: Wix's own related list first, then the same category, newest first. */
export async function getRelatedPosts(
  post: PostSummary & { relatedPostIds?: string[] },
  count = 3,
): Promise<DataResult<PostSummary[]>> {
  const related = post.relatedPostIds?.length
    ? await readWix(
        "getRelatedPosts",
        () => fetchPostsByIds(post.relatedPostIds ?? []),
        () => [],
      )
    : ({ status: "ok", data: [], source: "wix" } as const);
  const picked = related.status === "ok" ? related.data : [];
  if (picked.length >= count) return { status: "ok", data: picked.slice(0, count), source: "wix" };

  const all = await getAllPostSummaries();
  if (all.status !== "ok") return all;
  const seen = new Set([post.id, ...picked.map((p) => p.id)]);
  const sameCategory = all.data.filter(
    (p) => !seen.has(p.id) && p.categoryIds.some((c) => post.categoryIds.includes(c)),
  );
  const others = all.data.filter((p) => !seen.has(p.id) && !sameCategory.includes(p));
  return { ...all, data: [...picked, ...sameCategory, ...others].slice(0, count) };
}

/**
 * Keyword search across titles and excerpts. The Posts API has no full-text
 * filter, so this filters the cached list of summaries on the server.
 */
export async function searchPosts(
  query: string,
  params: { page?: number; pageSize?: number } = {},
): Promise<DataResult<PostList>> {
  const all = await getAllPostSummaries();
  if (all.status !== "ok") return all;
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  const matches = all.data.filter((p) => {
    const haystack = `${p.title} ${p.excerpt}`.toLowerCase();
    return terms.every((t) => haystack.includes(t));
  });
  const page = Math.max(1, params.page ?? 1);
  const pageSize = params.pageSize ?? DEFAULT_PAGE_SIZE;
  return {
    ...all,
    data: {
      posts: matches.slice((page - 1) * pageSize, page * pageSize),
      total: matches.length,
      page,
      pageSize,
      pageCount: Math.max(1, Math.ceil(matches.length / pageSize)),
    },
  };
}

export function listCategories(): Promise<DataResult<BlogCategory[]>> {
  return readWix("listCategories", fetchCategories, () => mockCategories);
}

export async function getCategoryBySlug(slug: string): Promise<DataResult<BlogCategory | null>> {
  const res = await listCategories();
  return res.status === "ok"
    ? { ...res, data: res.data.find((c) => c.slug === slug) ?? null }
    : res;
}

export function listTags(): Promise<DataResult<BlogTag[]>> {
  return readWix("listTags", fetchTags, () => mockTags);
}

export async function getTagBySlug(slug: string): Promise<DataResult<BlogTag | null>> {
  const res = await listTags();
  return res.status === "ok"
    ? { ...res, data: res.data.find((t) => t.slug === slug) ?? null }
    : res;
}

/** Post author, falling back to "DXTR Editorial" when the profile is private or missing. */
export async function getAuthor(memberId: string | undefined): Promise<Author> {
  if (!memberId) return DEFAULT_AUTHOR;
  const res = await readWix(
    "getAuthor",
    () => fetchAuthor(memberId),
    () => mockAuthors.find((a) => a.id === memberId) ?? null,
  );
  return (res.status === "ok" && res.data) || DEFAULT_AUTHOR;
}
