import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/cn";

type RevealProps = {
  children: ReactNode;
  /** Stagger step, 0 to 1. Use small steps (0.06) for staggered groups. */
  delay?: number;
  className?: string;
  as?: "div" | "li" | "section";
};

/**
 * Subtle fade-and-rise as the element scrolls into view, done in CSS with a
 * scroll-driven animation (see .reveal in globals.css): no JavaScript, nothing to
 * hydrate. Browsers without scroll-driven animations, and people who prefer reduced
 * motion, see the content static. Never use it on above-the-fold hero text.
 */
export function Reveal({ children, delay = 0, className, as: Tag = "div" }: RevealProps) {
  return (
    <Tag className={cn("reveal", className)} style={{ "--reveal-delay": delay } as CSSProperties}>
      {children}
    </Tag>
  );
}
