import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";

type CardProps = {
  href?: string;
  eyebrow?: ReactNode;
  title: ReactNode;
  titleLevel?: 2 | 3 | 4;
  children?: ReactNode;
  icon?: ReactNode;
  media?: ReactNode;
  footer?: ReactNode;
  variant?: "outline" | "raised" | "plain";
  className?: string;
};

/**
 * Content card. When given href the whole card is one link (the title carries
 * the accessible name; the stretched ::after makes the card clickable).
 */
export function Card({
  href,
  eyebrow,
  title,
  titleLevel = 3,
  children,
  icon,
  media,
  footer,
  variant = "outline",
  className,
}: CardProps) {
  const TitleTag = `h${titleLevel}` as const;
  return (
    <article
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-md transition-[border-color,box-shadow,transform] duration-500 ease-out-expo",
        variant === "outline" && "border border-line bg-surface",
        variant === "raised" && "bg-raised shadow-sm",
        variant === "plain" && "",
        href &&
          "focus-within:shadow-md hover:-translate-y-0.5 hover:border-line-strong hover:shadow-md",
        className,
      )}
    >
      {media ? <div className="relative">{media}</div> : null}
      <div className={cn("flex flex-1 flex-col", variant !== "plain" && "p-6 md:p-7")}>
        {icon ? (
          <div className="mb-8 text-accent-ink [&_svg]:size-7" aria-hidden="true">
            {icon}
          </div>
        ) : null}
        {eyebrow ? <p className="mb-3 eyebrow text-muted">{eyebrow}</p> : null}
        <TitleTag className="text-xl font-medium tracking-[-0.01em] text-balance">
          {href ? (
            <Link
              href={href}
              className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
            >
              {title}
            </Link>
          ) : (
            title
          )}
        </TitleTag>
        {children ? <div className="mt-3 text-muted">{children}</div> : null}
        {footer || href ? (
          <div className="mt-auto flex items-center justify-between gap-4 pt-8 text-xs text-muted">
            <div>{footer}</div>
            {href ? (
              <ArrowRight
                aria-hidden="true"
                strokeWidth={1.5}
                className="size-5 text-accent-ink transition-transform duration-500 ease-out-expo group-hover:translate-x-1"
              />
            ) : null}
          </div>
        ) : null}
      </div>
    </article>
  );
}
