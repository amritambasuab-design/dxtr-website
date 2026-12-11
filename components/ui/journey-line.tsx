import { cn } from "@/lib/cn";

/**
 * The recurring "journey line": a hairline that runs down the left gutter of
 * consecutive journey sections, with a ringed node where each section begins.
 * Purely decorative, so hidden from assistive technology and below lg.
 */
export function JourneyNode({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-y-0 hidden lg:block",
        "left-[calc(var(--spacing-gutter)/2-0.5px)]",
        className,
      )}
    >
      {/* the line extends past the section edges so consecutive sections join up */}
      <span className="absolute -top-[var(--spacing-section)] -bottom-[var(--spacing-section)] left-0 w-px bg-line" />
      <span className="absolute top-1 -left-[5px] block size-[11px] rounded-full border border-accent-ink bg-surface">
        <span className="absolute inset-[3px] rounded-full bg-accent-ink" />
      </span>
    </div>
  );
}

type JourneyStepsProps = {
  steps: { label: string; detail?: string }[];
  /** Highlights steps up to and including this index. */
  activeIndex?: number;
  orientation?: "horizontal" | "vertical";
  className?: string;
};

/** A labelled sequence on the journey line, used for engagement models and paths. */
export function JourneySteps({
  steps,
  activeIndex = steps.length - 1,
  orientation = "horizontal",
  className,
}: JourneyStepsProps) {
  // "horizontal" only applies from lg up; below that every sequence stacks vertically.
  const horizontal = orientation === "horizontal";
  return (
    <ol
      className={cn(
        "relative grid grid-cols-1 gap-8",
        horizontal && "lg:auto-cols-fr lg:grid-flow-col",
        className,
      )}
    >
      {steps.map((step, i) => {
        const active = i <= activeIndex;
        const last = i === steps.length - 1;
        return (
          <li key={step.label} className={cn("relative pl-8", horizontal && "lg:pt-8 lg:pl-0")}>
            <span
              aria-hidden="true"
              className={cn(
                "absolute top-0 left-[5px] w-px bg-line",
                last ? "h-3" : "-bottom-8",
                horizontal &&
                  "lg:top-[5px] lg:bottom-auto lg:left-0 lg:h-px lg:w-[calc(100%+2rem)]",
                horizontal && last && "lg:w-3",
              )}
            />
            <span
              aria-hidden="true"
              className={cn(
                "absolute top-1 left-0 block size-[11px] rounded-full border",
                horizontal && "lg:top-0",
                active ? "border-accent-ink bg-accent-ink" : "border-line-strong bg-surface",
              )}
            />
            <span className="eyebrow text-muted tabular-nums">
              {String(i + 1).padStart(2, "0")}
            </span>
            <p className="mt-2 text-lg font-medium">{step.label}</p>
            {step.detail ? <p className="mt-2 text-muted">{step.detail}</p> : null}
          </li>
        );
      })}
    </ol>
  );
}
