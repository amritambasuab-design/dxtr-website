import Form from "next/form";
import Link from "next/link";
import { Search } from "lucide-react";
import { insightsCopy as copy } from "@/content/insights";
import { listCategories, listTags } from "@/lib/wix/blog";
import { cn } from "@/lib/cn";

const chip =
  "inline-flex h-10 items-center gap-2 rounded-full border px-4 text-xs font-medium transition-colors";

/**
 * Topic chips, tag links and keyword search. Filters are plain links to archive
 * pages, so they work without JavaScript and every archive has its own URL.
 */
export async function InsightsFilters({
  activeCategory,
  activeTag,
}: {
  activeCategory?: string;
  activeTag?: string;
}) {
  const [cats, tags] = await Promise.all([listCategories(), listTags()]);
  const categories = cats.status === "ok" ? cats.data : [];
  const tagList = tags.status === "ok" ? tags.data : [];
  const none = !activeCategory && !activeTag;

  return (
    <div className="flex flex-col gap-6 border-y border-line py-6">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <nav aria-label={copy.filters.topics}>
          <ul className="flex flex-wrap gap-2">
            <li>
              <Link
                href="/insights"
                aria-current={none ? "page" : undefined}
                className={cn(
                  chip,
                  none
                    ? "border-fg bg-fg text-surface"
                    : "border-line-strong hover:border-fg",
                )}
              >
                {copy.filters.all}
              </Link>
            </li>
            {categories.map((c) => {
              const on = c.slug === activeCategory;
              return (
                <li key={c.id}>
                  <Link
                    href={`/insights/category/${c.slug}`}
                    aria-current={on ? "page" : undefined}
                    className={cn(
                      chip,
                      on ? "border-fg bg-fg text-surface" : "border-line-strong hover:border-fg",
                    )}
                  >
                    {c.label}
                    <span className={cn("tabular-nums", on ? "opacity-70" : "text-muted")}>
                      {c.postCount}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <Form action="/insights" role="search" className="flex w-full gap-2 lg:w-80">
          <label htmlFor="insights-q" className="sr-only">
            {copy.filters.searchLabel}
          </label>
          <div className="relative flex-1">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted"
            />
            <input
              id="insights-q"
              name="q"
              type="search"
              placeholder={copy.filters.searchPlaceholder}
              className="h-10 w-full rounded-full border border-line-strong bg-raised pr-4 pl-10 text-xs focus:border-accent-ink focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="h-10 rounded-full border border-line-strong px-4 text-xs font-medium hover:border-fg"
          >
            {copy.filters.searchSubmit}
          </button>
        </Form>
      </div>

      {tagList.length ? (
        <nav aria-label={copy.filters.tags} className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
          <span className="eyebrow text-muted">{copy.filters.tags}</span>
          {tagList.map((t) => (
            <Link
              key={t.id}
              href={`/insights/tag/${t.slug}`}
              aria-current={t.slug === activeTag ? "page" : undefined}
              className="text-muted underline-offset-4 hover:text-fg hover:underline aria-[current=page]:font-medium aria-[current=page]:text-accent-ink aria-[current=page]:underline"
            >
              #{t.label}
            </Link>
          ))}
        </nav>
      ) : null}
    </div>
  );
}
