import { cn } from "@/lib/cn";
import { Counter } from "./counter";
import { Placeholder, isPlaceholder } from "./placeholder";

type StatProps = {
  /** A number to count up to, or a placeholder string such as "[STAT: entities incorporated]". */
  value: number | string;
  prefix?: string;
  suffix?: string;
  label: string;
  className?: string;
};

/**
 * A single figure with its label. Numbers animate once in view; placeholder
 * strings render as placeholders so no statistic is ever invented.
 */
export function Stat({ value, prefix, suffix, label, className }: StatProps) {
  return (
    <div className={cn("border-t border-line pt-5", className)}>
      <p className="font-display text-5xl text-fg tabular-nums">
        {typeof value === "number" ? (
          <>
            {prefix}
            <Counter to={value} />
            {suffix}
          </>
        ) : isPlaceholder(value) ? (
          <Placeholder className="font-sans text-base">{value}</Placeholder>
        ) : (
          value
        )}
      </p>
      <p className="mt-2 max-w-[22ch] text-muted">{label}</p>
    </div>
  );
}
