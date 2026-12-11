import { cn } from "@/lib/cn";

/**
 * Interim typographic wordmark: [LOGO] placeholder until the client supplies
 * the final logo files (see PLACEHOLDERS.md). The node mark echoes the journey line.
 */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6 shrink-0">
        <circle cx="12" cy="12" r="10.5" fill="none" stroke="currentColor" strokeWidth="1.25" />
        <path d="M1.5 12H8" stroke="currentColor" strokeWidth="1.25" />
        <circle cx="12" cy="12" r="4" fill="var(--accent-ink)" />
      </svg>
      <span className="flex items-baseline gap-1.5">
        <span className="text-lg font-semibold tracking-[0.12em]">DXTR</span>{" "}
        <span className="text-xs tracking-[0.08em] text-muted uppercase">Solutions</span>
      </span>
    </span>
  );
}
