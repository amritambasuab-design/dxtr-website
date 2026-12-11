/**
 * Domain types for Wix-backed content. Components depend on these, never on
 * SDK types, so the SDK can change without touching the UI.
 * Every value is plain, serialisable JSON (dates are ISO strings).
 */

/** Result of every data-layer read. Components branch on `status`. */
export type DataResult<T> =
  { status: "ok"; data: T; source: "wix" | "mock" } | { status: "error"; message: string };

export type ImageAsset = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

export type SeoMeta = {
  title?: string;
  description?: string;
  image?: string;
  noIndex?: boolean;
  canonical?: string;
};

/** Ricos rich-content document as returned by Wix. Rendered by the Ricos viewer. */
export type RichContentDoc = {
  nodes: RichNode[];
  metadata?: Record<string, unknown>;
  documentStyle?: Record<string, unknown>;
};

export type RichNode = {
  type: string;
  id?: string;
  nodes?: RichNode[];
  textData?: { text: string; decorations?: unknown[] };
  headingData?: { level: number };
  [key: string]: unknown;
};

export type Author = {
  id: string;
  name: string;
  slug?: string;
  title?: string;
  photo?: ImageAsset;
};

export type BlogCategory = {
  id: string;
  slug: string;
  label: string;
  title: string;
  description?: string;
  postCount: number;
  cover?: ImageAsset;
  seo: SeoMeta;
};

export type BlogTag = {
  id: string;
  slug: string;
  label: string;
  postCount: number;
};

export type PostSummary = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  updatedAt?: string;
  readingMinutes: number;
  featured: boolean;
  pinned: boolean;
  categoryIds: string[];
  tagIds: string[];
  authorId?: string;
  cover?: ImageAsset;
};

export type Post = PostSummary & {
  richContent?: RichContentDoc;
  contentText?: string;
  relatedPostIds: string[];
  seo: SeoMeta;
};

export type PostListParams = {
  page?: number;
  pageSize?: number;
  categoryId?: string;
  tagId?: string;
  featured?: boolean;
};

export type PostList = {
  posts: PostSummary[];
  total: number;
  page: number;
  pageSize: number;
  pageCount: number;
};

/* ---------- CMS ---------- */

export type JobOpening = {
  id: string;
  slug: string;
  title: string;
  jobFunction: string;
  location: string;
  employmentType: string;
  workMode?: string;
  summary: string;
  description?: RichContentDoc;
  applyUrl?: string;
  applyEmail?: string;
  postedAt?: string;
};

export type OfficeLocation = {
  id: string;
  name: string;
  city: string;
  country: string;
  addressLines: string[];
  phone?: string;
  email?: string;
  mapUrl?: string;
  isHeadquarters: boolean;
  order: number;
};

export type PartnerLogo = {
  id: string;
  name: string;
  kind: "partner" | "accreditation";
  logo?: ImageAsset;
  url?: string;
  order: number;
};

/* ---------- Writes ---------- */

export type SubmitResult =
  | { ok: true; source: "wix" | "mock" }
  | { ok: false; reason: "not-configured" | "wix-error" | "rate-limited"; message: string };
