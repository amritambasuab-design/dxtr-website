import type { Author, BlogCategory, BlogTag, Post, RichContentDoc, RichNode } from "../types";

/*
 * DEMO CONTENT FOR LOCAL DEVELOPMENT ONLY.
 * Used when WIX_CLIENT_ID is not set. Every post is marked [DEMO] and states
 * no legal, tax or regulatory position as fact. Never publish this content.
 */

let n = 0;
const id = () => `demo-node-${++n}`;
const text = (t: string): RichNode => ({
  type: "TEXT",
  id: "",
  nodes: [],
  textData: { text: t, decorations: [] },
});
const p = (t: string): RichNode => ({
  type: "PARAGRAPH",
  id: id(),
  nodes: [text(t)],
  paragraphData: {},
});
const h = (level: 2 | 3, t: string): RichNode => ({
  type: "HEADING",
  id: id(),
  nodes: [text(t)],
  headingData: { level },
});
const ul = (entries: string[]): RichNode => ({
  type: "BULLETED_LIST",
  id: id(),
  nodes: entries.map((e) => ({ type: "LIST_ITEM", id: id(), nodes: [p(e)] })),
  bulletedListData: {},
});
const quote = (t: string): RichNode => ({
  type: "BLOCKQUOTE",
  id: id(),
  nodes: [p(t)],
  blockquoteData: {},
});
const doc = (...nodes: RichNode[]): RichContentDoc => ({ nodes, metadata: { version: 1 } });

const demoNotice = p(
  "This is demonstration content used while the site is developed. It is not advice and will be replaced by articles written and reviewed by DXTR Solutions.",
);

export const mockAuthors: Author[] = [
  { id: "demo-author-1", name: "DXTR Editorial", slug: "dxtr-editorial", title: "[AUTHOR TITLE]" },
];

export const mockCategories: BlogCategory[] = [
  {
    id: "cat-entry",
    slug: "market-entry",
    label: "Market entry",
    title: "Market entry",
    description: "Planning and structuring an entry into India.",
    postCount: 2,
    seo: {},
  },
  {
    id: "cat-people",
    slug: "talent-and-hiring",
    label: "Talent and hiring",
    title: "Talent and hiring",
    description: "Building a team in India.",
    postCount: 2,
    seo: {},
  },
  {
    id: "cat-ops",
    slug: "operations",
    label: "Operations",
    title: "Operations",
    description: "Running an Indian entity day to day.",
    postCount: 2,
    seo: {},
  },
];

export const mockTags: BlogTag[] = [
  { id: "tag-gcc", slug: "gcc", label: "GCC", postCount: 2 },
  { id: "tag-planning", slug: "planning", label: "Planning", postCount: 3 },
  { id: "tag-workspace", slug: "workspace", label: "Workspace", postCount: 1 },
  { id: "tag-technology", slug: "technology", label: "Technology", postCount: 1 },
];

type MockSeed = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  minutes: number;
  categoryId: string;
  tagIds: string[];
  featured?: boolean;
  body: RichNode[];
};

const seeds: MockSeed[] = [
  {
    slug: "demo-questions-before-entering-india",
    title: "[DEMO] Questions to ask before you plan an India entry",
    excerpt:
      "Demo post. A checklist-style outline used to test the article layout, table of contents and reading progress.",
    date: "2026-11-28",
    minutes: 6,
    categoryId: "cat-entry",
    tagIds: ["tag-planning"],
    featured: true,
    body: [
      demoNotice,
      h(2, "Start with the outcome"),
      p(
        "Placeholder paragraph. Describe what the business wants India to do in its first two years, in plain terms.",
      ),
      ul([
        "Who will the India team serve?",
        "Which functions move first?",
        "What does success look like at twelve months?",
      ]),
      h(2, "Map the decisions"),
      p(
        "Placeholder paragraph. Each decision depends on others, so sequencing matters more than speed.",
      ),
      h(3, "Decisions that shape the rest"),
      p(
        "Placeholder paragraph about structure, location and hiring model. Final copy to be written by DXTR.",
      ),
      quote("Placeholder pull quote for layout testing."),
      h(2, "Agree who owns what"),
      p("Placeholder paragraph about a single accountable partner versus many vendors."),
    ],
  },
  {
    slug: "demo-setting-up-a-gcc",
    title: "[DEMO] What goes into a Global Capability Centre plan",
    excerpt: "Demo post. Outline content used to test category and tag archives.",
    date: "2026-11-14",
    minutes: 5,
    categoryId: "cat-entry",
    tagIds: ["tag-gcc", "tag-planning"],
    body: [
      demoNotice,
      h(2, "Scope"),
      p("Placeholder paragraph."),
      h(2, "Location"),
      p("Placeholder paragraph."),
      h(2, "Operating model"),
      p("Placeholder paragraph."),
    ],
  },
  {
    slug: "demo-hiring-your-first-team",
    title: "[DEMO] Hiring your first team in India",
    excerpt: "Demo post. Used to test cards, related posts and pagination.",
    date: "2026-10-30",
    minutes: 4,
    categoryId: "cat-people",
    tagIds: ["tag-planning"],
    body: [
      demoNotice,
      h(2, "Roles first"),
      p("Placeholder paragraph."),
      h(2, "Then the hiring model"),
      p("Placeholder paragraph."),
    ],
  },
  {
    slug: "demo-building-a-gcc-leadership-team",
    title: "[DEMO] Building a leadership team for a new centre",
    excerpt: "Demo post. Used to test tag filtering.",
    date: "2026-10-12",
    minutes: 5,
    categoryId: "cat-people",
    tagIds: ["tag-gcc"],
    body: [demoNotice, h(2, "Placeholder heading"), p("Placeholder paragraph.")],
  },
  {
    slug: "demo-choosing-a-workspace",
    title: "[DEMO] Co-working, managed office or your own fit-out",
    excerpt: "Demo post. Used to test the operations category.",
    date: "2026-09-25",
    minutes: 4,
    categoryId: "cat-ops",
    tagIds: ["tag-workspace"],
    body: [demoNotice, h(2, "Placeholder heading"), p("Placeholder paragraph.")],
  },
  {
    slug: "demo-day-one-technology",
    title: "[DEMO] Technology to have ready on day one",
    excerpt: "Demo post. Used to test the search and empty states.",
    date: "2026-09-08",
    minutes: 3,
    categoryId: "cat-ops",
    tagIds: ["tag-technology"],
    body: [demoNotice, h(2, "Placeholder heading"), p("Placeholder paragraph.")],
  },
];

export const mockPosts: Post[] = seeds.map((s, i) => ({
  id: `demo-post-${i + 1}`,
  slug: s.slug,
  title: s.title,
  excerpt: s.excerpt,
  publishedAt: `${s.date}T09:00:00.000Z`,
  readingMinutes: s.minutes,
  featured: Boolean(s.featured),
  pinned: false,
  categoryIds: [s.categoryId],
  tagIds: s.tagIds,
  authorId: "demo-author-1",
  richContent: doc(...s.body),
  relatedPostIds: [],
  // Demo posts must never be indexed.
  seo: { noIndex: true },
}));
