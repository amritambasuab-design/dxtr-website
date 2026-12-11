import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Small label for categories, tags, locations and job functions. */
export function Badge({
  children,
  variant = "outline",
  className,
}: {
  children: ReactNode;
  variant?: "outline" | "soft" | "solid";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex h-7 items-center rounded-full px-3 text-xs font-medium",
        variant === "outline" && "border border-line-strong text-fg",
        variant === "soft" && "bg-accent-soft text-[var(--ink-950)]",
        variant === "solid" && "bg-fg text-surface",
        className,
      )}
    >
      {children}
    </span>
  );
}
