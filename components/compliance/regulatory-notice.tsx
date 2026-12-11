import { Info } from "lucide-react";
import { PlaceholderText } from "@/components/ui/placeholder";
import type { Regulation } from "@/content/services";
import { cn } from "@/lib/cn";

/**
 * Disclaimer for pages describing regulated professional services
 * (legal under Bar Council of India rules, audit and tax under ICAI,
 * company secretarial under ICSI). Wording is flagged for professional review.
 */
export function RegulatoryNotice({
  regulation,
  className,
}: {
  regulation: Regulation;
  className?: string;
}) {
  return (
    <aside
      aria-label="Important notice"
      className={cn(
        "flex gap-4 rounded-md border border-line-strong bg-raised p-5 md:p-6",
        className,
      )}
    >
      <Info
        aria-hidden="true"
        className="mt-0.5 size-5 shrink-0 text-accent-ink"
        strokeWidth={1.5}
      />
      <div className="text-xs">
        <p className="font-medium text-fg">Important notice</p>
        <p className="mt-1.5 text-muted">
          <PlaceholderText text={regulation.notice} />
        </p>
        <p className="mt-3 text-muted">
          Services reserved by law for licensed professionals are delivered by{" "}
          <PlaceholderText text={regulation.deliveredBy} />, in line with the rules of the{" "}
          {regulation.body}.
        </p>
      </div>
    </aside>
  );
}
