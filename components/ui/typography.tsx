import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;
type HeadingSize = "display" | "xl" | "lg" | "md" | "sm" | "xs";

const sizeClass: Record<HeadingSize, string> = {
  display: "font-display text-7xl font-normal",
  xl: "font-display text-6xl font-normal",
  lg: "font-display text-5xl font-normal",
  md: "font-display text-4xl font-normal",
  sm: "font-display text-3xl font-normal",
  xs: "font-sans text-xl font-medium tracking-[-0.01em]",
};

const defaultSize: Record<HeadingLevel, HeadingSize> = {
  1: "xl",
  2: "lg",
  3: "sm",
  4: "xs",
  5: "xs",
  6: "xs",
};

type HeadingProps = {
  level?: HeadingLevel;
  /** Visual size, independent of the semantic level. */
  size?: HeadingSize;
  id?: string;
  className?: string;
  children: ReactNode;
};

/** Semantic level and visual size are separate so the outline stays correct. */
export function Heading({ level = 2, size, id, className, children }: HeadingProps) {
  const Tag = `h${level}` as const;
  return (
    <Tag id={id} className={cn(sizeClass[size ?? defaultSize[level]], className)}>
      {children}
    </Tag>
  );
}

/** Small uppercase label above a heading. */
export function Eyebrow({
  children,
  className,
  accent = true,
}: {
  children: ReactNode;
  className?: string;
  accent?: boolean;
}) {
  return (
    <p className={cn("eyebrow", accent ? "text-accent-ink" : "text-muted", className)}>
      {children}
    </p>
  );
}

/** Introductory paragraph under a heading. */
export function Lead({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn("max-w-prose text-lg text-muted", className)}>{children}</p>;
}

/** Italic serif emphasis inside a display heading, e.g. "One partner for your <Em>entire</Em> India journey". */
export function Em({ children }: { children: ReactNode }) {
  return <em className="font-display text-accent-ink italic">{children}</em>;
}

type SectionHeaderProps = {
  eyebrow?: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  id?: string;
  level?: HeadingLevel;
  size?: HeadingSize;
  align?: "start" | "split";
  className?: string;
  actions?: ReactNode;
};

/**
 * Standard section opening. "split" places the lead in the right-hand columns,
 * giving the asymmetric editorial composition used on key pages.
 */
export function SectionHeader({
  eyebrow,
  title,
  lead,
  id,
  level = 2,
  size,
  align = "start",
  className,
  actions,
}: SectionHeaderProps) {
  if (align === "split") {
    return (
      <header className={cn("grid-page gap-y-6", className)}>
        <div className="col-span-4 md:col-span-8 lg:col-span-6">
          {eyebrow ? <Eyebrow className="mb-5">{eyebrow}</Eyebrow> : null}
          <Heading level={level} size={size} id={id}>
            {title}
          </Heading>
        </div>
        {lead || actions ? (
          <div className="col-span-4 flex flex-col justify-end gap-6 md:col-span-8 lg:col-span-5 lg:col-start-8">
            {lead ? <Lead>{lead}</Lead> : null}
            {actions}
          </div>
        ) : null}
      </header>
    );
  }
  return (
    <header className={cn("max-w-3xl", className)}>
      {eyebrow ? <Eyebrow className="mb-5">{eyebrow}</Eyebrow> : null}
      <Heading level={level} size={size} id={id}>
        {title}
      </Heading>
      {lead ? <Lead className="mt-6">{lead}</Lead> : null}
      {actions ? <div className="mt-8">{actions}</div> : null}
    </header>
  );
}
