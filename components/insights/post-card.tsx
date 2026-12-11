import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ImageSlot } from "@/components/ui/placeholder";
import type { BlogCategory, PostSummary } from "@/lib/wix/types";
import { cn } from "@/lib/cn";
import { formatDate } from "@/lib/format";

type Props = {
  post: PostSummary;
  categories?: BlogCategory[];
  /** "feature" is the large layout used for the featured post. */
  variant?: "default" | "feature";
  headingLevel?: 2 | 3;
  priority?: boolean;
  className?: string;
};

export function postHref(slug: string) {
  return `/insights/${slug}`;
}

/** Article card. The title link stretches over the whole card. */
export function PostCard({
  post,
  categories = [],
  variant = "default",
  headingLevel = 3,
  priority,
  className,
}: Props) {
  const category = categories.find((c) => post.categoryIds.includes(c.id));
  const Title = `h${headingLevel}` as const;
  const feature = variant === "feature";

  return (
    <article
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-md border border-line bg-raised transition-[box-shadow,transform,border-color] duration-500 ease-out-expo focus-within:shadow-md hover:-translate-y-0.5 hover:border-line-strong hover:shadow-md",
        feature && "md:grid md:grid-cols-12",
        className,
      )}
    >
      <div className={cn("relative overflow-hidden", feature && "md:col-span-7")}>
        {post.cover ? (
          <Image
            src={post.cover.src}
            alt={post.cover.alt}
            width={post.cover.width}
            height={post.cover.height}
            priority={priority}
            sizes={
              feature
                ? "(min-width: 768px) 58vw, 100vw"
                : "(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
            }
            className="aspect-[16/9] size-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.02]"
          />
        ) : (
          <ImageSlot
            label="article cover"
            ratio="16/9"
            className={cn("rounded-none", feature && "md:h-full")}
          />
        )}
      </div>
      <div className={cn("flex flex-1 flex-col p-6 md:p-7", feature && "md:col-span-5 md:p-10")}>
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-2xs tracking-wide text-muted uppercase">
          {category ? <span className="font-medium text-accent-ink">{category.label}</span> : null}
          <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
          <span>{post.readingMinutes} min read</span>
        </p>
        <Title
          className={cn(
            "mt-3 font-medium tracking-[-0.01em] text-balance",
            feature ? "font-display text-4xl font-normal" : "text-xl",
          )}
        >
          <Link
            href={postHref(post.slug)}
            className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
          >
            {post.title}
          </Link>
        </Title>
        <p className={cn("mt-3 text-muted", !feature && "line-clamp-3")}>{post.excerpt}</p>
        <span
          aria-hidden="true"
          className="mt-auto flex items-center gap-2 pt-6 text-xs font-medium text-accent-ink"
        >
          Read article
          <ArrowRight className="size-4 transition-transform duration-500 group-hover:translate-x-1" />
        </span>
      </div>
    </article>
  );
}
