import { useId, type ReactNode } from "react";
import { ImageIcon } from "lucide-react";
import { cn } from "@/lib/cn";

/**
 * Marks content the client must supply, e.g. [STAT: entities incorporated].
 * Visually distinct so nothing ships by accident. Every use is listed in PLACEHOLDERS.md.
 */
export function Placeholder({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-block rounded-xs border border-dashed border-line-strong px-1.5 py-0.5 font-mono text-[0.85em] leading-tight text-muted",
        className,
      )}
    >
      {children}
    </span>
  );
}

// "[NAME]" or "[NAME: detail]", allowing one nested "[NAME]" inside the detail.
const INLINE = /\[[A-Z][A-Z \-/]*(?::(?:[^[\]]|\[[^\]]*\])*)?\]/g;

/** Renders text with any inline "[PLACEHOLDER]" tokens highlighted. */
export function PlaceholderText({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(INLINE)) {
    const i = m.index ?? 0;
    if (i > last) parts.push(text.slice(last, i));
    parts.push(<Placeholder key={i}>{m[0]}</Placeholder>);
    last = i + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}

/** True for strings written as placeholders: "[SOMETHING: ...]". */
export function isPlaceholder(value: string): boolean {
  return /^\[[A-Z][A-Z \-/]*(:.*)?\]$/.test(value.trim());
}

type ImageSlotProps = {
  /** What the real photograph should show. */
  label: string;
  ratio?: "16/9" | "4/3" | "3/2" | "1/1" | "4/5" | "21/9";
  className?: string;
  tone?: "light" | "dark";
};

/**
 * Labelled slot for real photography. Renders an architectural gradient with a
 * fine line pattern until the client supplies the image.
 */
export function ImageSlot({ label, ratio = "4/3", className, tone = "light" }: ImageSlotProps) {
  const patternId = `slot${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  return (
    <figure
      role="img"
      aria-label={`Image placeholder: ${label}`}
      style={{ aspectRatio: ratio }}
      className={cn(
        "relative overflow-hidden rounded-md",
        tone === "light"
          ? "bg-[linear-gradient(135deg,var(--stone-100),var(--stone-50)_55%,var(--accent-soft))]"
          : "bg-[linear-gradient(135deg,var(--ink-800),var(--ink-950)_60%)]",
        className,
      )}
    >
      <svg aria-hidden="true" className="absolute inset-0 size-full opacity-60">
        <defs>
          <pattern id={patternId} width="14" height="14" patternUnits="userSpaceOnUse">
            <path
              d="M0 14L14 0"
              stroke={tone === "light" ? "var(--stone-300)" : "var(--ink-600)"}
              strokeWidth="0.5"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>
      <figcaption
        className={cn(
          "absolute bottom-3 left-3 flex items-center gap-2 rounded-xs px-2 py-1 font-mono text-2xs tracking-wide uppercase",
          tone === "light" ? "bg-paper/85 text-[var(--stone-700)]" : "bg-ink/70 text-paper",
        )}
      >
        <ImageIcon aria-hidden="true" className="size-3.5" strokeWidth={1.5} />
        [PHOTO: {label}]
      </figcaption>
    </figure>
  );
}

/** True when a string contains a placeholder anywhere, e.g. "[DEMO ROLE] Talent Partner". */
export function containsPlaceholder(value: string): boolean {
  return /\[[A-Z][A-Z \-/0-9]*(:[^\]]*)?\]/.test(value);
}
