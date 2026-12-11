import { EmptyState, ErrorState } from "@/components/ui/states";
import { getLatestPosts, listCategories } from "@/lib/wix/blog";
import { PostCard } from "./post-card";

/** Newest posts as a card grid, with empty and error states. */
export async function LatestPosts({
  count = 3,
  excludeId,
  empty,
  error,
}: {
  count?: number;
  excludeId?: string;
  empty: string;
  error: string;
}) {
  const [posts, cats] = await Promise.all([getLatestPosts(count + 1), listCategories()]);
  if (posts.status === "error") return <ErrorState title={error} />;
  const list = posts.data.filter((p) => p.id !== excludeId).slice(0, count);
  if (list.length === 0) return <EmptyState title={empty} />;
  const categories = cats.status === "ok" ? cats.data : [];
  return (
    <ul className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {list.map((p) => (
        <li key={p.id} className="flex">
          <PostCard post={p} categories={categories} className="w-full" />
        </li>
      ))}
    </ul>
  );
}
