import type { ReactNode } from "react";
import { Plus } from "lucide-react";
import { cn } from "@/lib/cn";

export type AccordionItem = { id: string; question: string; answer: ReactNode };

/**
 * Accessible accordion built on native <details>/<summary>: keyboard and screen
 * reader support with zero client JavaScript. Pass `exclusive` to allow only one
 * open item at a time (uses the native `name` grouping).
 */
export function Accordion({
  items,
  exclusive = false,
  groupName = "accordion",
  className,
}: {
  items: AccordionItem[];
  exclusive?: boolean;
  groupName?: string;
  className?: string;
}) {
  // Summary has an implicit button role, so the question is plain text, not a heading.
  return (
    <div className={cn("border-t border-line", className)}>
      {items.map((item) => (
        <details
          key={item.id}
          name={exclusive ? groupName : undefined}
          className="group border-b border-line [&::-webkit-details-marker]:hidden"
        >
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 [&::-webkit-details-marker]:hidden">
            <span className="text-lg font-medium">{item.question}</span>
            <span
              aria-hidden="true"
              className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full border border-line-strong transition-[transform,background-color,border-color] duration-300 ease-out-expo group-open:rotate-45 group-open:border-accent group-open:bg-accent group-open:text-on-accent"
            >
              <Plus className="size-4" strokeWidth={1.75} />
            </span>
          </summary>
          <div className="max-w-prose pr-12 pb-7 text-muted [&_p+p]:mt-4">{item.answer}</div>
        </details>
      ))}
    </div>
  );
}
