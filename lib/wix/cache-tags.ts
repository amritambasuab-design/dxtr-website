/** Cache tags for Wix data. Shared by the data layer and the revalidation route. */
export const wixTags = {
  posts: "wix:posts",
  categories: "wix:categories",
  tags: "wix:tags",
  authors: "wix:authors",
  cms: (collection: string) => `wix:cms:${collection}`,
} as const;
