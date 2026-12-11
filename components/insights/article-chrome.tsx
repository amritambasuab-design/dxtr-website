"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import { Check, Link2, Mail } from "lucide-react";
import { motion, useScroll, useSpring } from "framer-motion";
import type { TocItem } from "@/lib/insights/toc";
import { cn } from "@/lib/cn";

/** Thin bar at the top of the window showing how far through the article the reader is. */
export function ReadingProgress({ targetId }: { targetId: string }) {
  const target = useRef<HTMLElement | null>(null);
  // Declared before useScroll so the ref is filled before framer-motion reads it.
  useEffect(() => {
    target.current = document.getElementById(targetId);
  }, [targetId]);
  return <ProgressBar target={target} />;
}

function ProgressBar({ target }: { target: RefObject<HTMLElement | null> }) {
  const { scrollYProgress } = useScroll({ target, offset: ["start start", "end end"] });
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-50 h-[3px] origin-left bg-accent"
    />
  );
}

/** Table of contents that highlights the section currently in view. */
export function TableOfContents({ items, title }: { items: TocItem[]; title: string }) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const els = items
      .map((i) => document.getElementById(i.id))
      .filter((e): e is HTMLElement => e !== null);
    if (!els.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-90px 0px -65% 0px" },
    );
    els.forEach((e) => observer.observe(e));
    return () => observer.disconnect();
  }, [items]);

  if (items.length < 2) return null;
  return (
    <nav aria-label={title}>
      <p className="eyebrow text-muted">{title}</p>
      <ol className="mt-4 flex flex-col border-l border-line text-xs">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              aria-current={active === item.id ? "location" : undefined}
              className={cn(
                "-ml-px block border-l py-1.5 transition-colors",
                item.level === 3 ? "pl-7" : "pl-4",
                active === item.id
                  ? "border-accent-ink font-medium text-fg"
                  : "border-transparent text-muted hover:text-fg",
              )}
            >
              {item.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Share links. Plain URLs only: no third-party scripts or tracking pixels. */
export function ShareLinks({
  url,
  title,
  label,
  copyLabel,
  copiedLabel,
}: {
  url: string;
  title: string;
  label: string;
  copyLabel: string;
  copiedLabel: string;
}) {
  const [copied, setCopied] = useState(false);
  const enc = encodeURIComponent;
  const links = [
    { name: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}` },
    { name: "X", href: `https://x.com/intent/post?url=${enc(url)}&text=${enc(title)}` },
  ];
  const chip =
    "inline-flex h-9 items-center gap-1.5 rounded-full border border-line-strong px-3.5 text-xs font-medium transition-colors hover:border-fg";

  return (
    <div>
      <p className="eyebrow text-muted">{label}</p>
      <ul className="mt-3 flex flex-wrap gap-2">
        {links.map((l) => (
          <li key={l.name}>
            <a href={l.href} target="_blank" rel="noopener noreferrer" className={chip}>
              {l.name}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
        ))}
        <li>
          <a href={`mailto:?subject=${enc(title)}&body=${enc(url)}`} className={chip}>
            <Mail aria-hidden="true" className="size-3.5" />
            Email
          </a>
        </li>
        <li>
          <button
            type="button"
            className={chip}
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(url);
                setCopied(true);
                setTimeout(() => setCopied(false), 2500);
              } catch {
                /* clipboard unavailable: the other options still work */
              }
            }}
          >
            {copied ? (
              <Check aria-hidden="true" className="size-3.5 text-success" />
            ) : (
              <Link2 aria-hidden="true" className="size-3.5" />
            )}
            {copyLabel}
          </button>
          <span role="status" className="sr-only">
            {copied ? copiedLabel : ""}
          </span>
        </li>
      </ul>
    </div>
  );
}
