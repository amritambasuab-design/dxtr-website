export const insightsCopy = {
  seo: {
    title: "Insights",
    description:
      "Practical articles on entering, setting up and operating in India, from the DXTR Solutions team.",
  },
  hero: {
    eyebrow: "Insights",
    title: "Practical notes on doing business in India.",
    lead: "Articles from the DXTR team on entry planning, hiring, workspace, compliance and running an India operation.",
  },
  filters: {
    label: "Filter articles",
    all: "All articles",
    topics: "Topics",
    tags: "Tags",
    searchLabel: "Search articles",
    searchPlaceholder: "Search by keyword",
    searchSubmit: "Search",
    clear: "Clear search",
  },
  featured: "Featured",
  results: (n: number, q: string) =>
    `${n} ${n === 1 ? "article" : "articles"} matching “${q}”`,
  empty: {
    title: "No articles found",
    body: "Try a different keyword or browse all articles.",
    reset: "See all articles",
  },
  error: {
    title: "Articles could not be loaded",
    body: "Please try again in a moment.",
  },
  pagination: { label: "Pagination", previous: "Previous", next: "Next", page: "Page" },
  archive: {
    category: (label: string) => `Articles on ${label.toLowerCase()}`,
    tag: (label: string) => `Articles tagged ${label}`,
  },
  post: {
    contents: "On this page",
    share: "Share this article",
    copyLink: "Copy link",
    copied: "Link copied",
    writtenBy: "Written by",
    related: "Related articles",
    minRead: "min read",
    published: "Published",
    updated: "Updated",
    disclaimer:
      "This article is general information, not legal, tax or financial advice. Speak to a qualified adviser about your circumstances.",
    cta: {
      eyebrow: "Planning an India entry?",
      title: "Talk to us about where you are and what comes next.",
      primary: { label: "Book a consultation", href: "/book-a-consultation" },
      secondary: { label: "Explore our services", href: "/services" },
    },
  },
  newsletter: {
    title: "Get new articles by email",
    body: "The DXTR briefing: occasional notes on entering and operating in India.",
  },
  rss: {
    title: "DXTR Solutions Insights",
    description: "Articles on entering, setting up and operating in India.",
  },
};
