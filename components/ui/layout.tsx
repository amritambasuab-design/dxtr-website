import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { JourneyNode } from "./journey-line";

type ContainerProps<T extends ElementType> = {
  as?: T;
  className?: string;
  children: ReactNode;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "className" | "children">;

/** Centred page container with fluid side margins. */
export function Container<T extends ElementType = "div">({
  as,
  className,
  children,
  ...rest
}: ContainerProps<T>) {
  const Tag = as ?? "div";
  return (
    <Tag className={cn("container-page", className)} {...rest}>
      {children}
    </Tag>
  );
}

/** 12-column grid (8 on tablet, 4 on mobile). Children place themselves with col-span classes. */
export function Grid({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("grid-page gap-y-10", className)}>{children}</div>;
}

export type Tone = "light" | "alt" | "dark";

type SectionProps = {
  id?: string;
  tone?: Tone;
  /** Vertical rhythm: default section spacing or a tighter variant. */
  spacing?: "default" | "compact" | "none";
  /** Draws the journey-line motif down the left gutter of this section. */
  journey?: boolean;
  className?: string;
  containerClassName?: string;
  /** Set false to manage the container yourself (full-bleed content). */
  contained?: boolean;
  labelledBy?: string;
  children: ReactNode;
};

/**
 * The unit of page rhythm. Every page is a stack of Sections.
 * tone="dark" switches every semantic token inside it (text, borders, accent ink).
 */
export function Section({
  id,
  tone = "light",
  spacing = "default",
  journey = false,
  className,
  containerClassName,
  contained = true,
  labelledBy,
  children,
}: SectionProps) {
  const inner = contained ? (
    <Container className={cn("relative", containerClassName)}>
      {journey ? <JourneyNode /> : null}
      {children}
    </Container>
  ) : (
    children
  );

  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      data-tone={tone === "dark" ? "dark" : "light"}
      className={cn(
        "relative isolate",
        tone === "alt" && "bg-surface-alt",
        spacing === "default" && "py-section",
        spacing === "compact" && "py-section-sm",
        className,
      )}
    >
      {inner}
    </section>
  );
}
