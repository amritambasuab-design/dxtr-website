"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { cn } from "@/lib/cn";

export type JourneyStageView = {
  id: string;
  title: string;
  summary: string;
  detail: string;
  outputs: string[];
  services: { slug: string; name: string }[];
};

type Labels = { stages: string; stage: string; services: string; outputs: string };

/**
 * Scroll-driven journey: a sticky index with a line that fills as the reader
 * moves through the stages. All content is in the HTML; motion only adds emphasis,
 * and is switched off for people who prefer reduced motion.
 */
export function JourneyScroll({ stages, labels }: { stages: JourneyStageView[]; labels: Labels }) {
  const container = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: container, offset: ["start 60%", "end 60%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  const [active, setActive] = useState(stages[0]?.id);

  useEffect(() => {
    const els = stages
      .map((s) => document.getElementById(`stage-${s.id}`))
      .filter((e): e is HTMLElement => e !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target.id.replace(/^stage-/, ""));
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((e) => observer.observe(e));
    return () => observer.disconnect();
  }, [stages]);

  return (
    <div className="grid-page gap-y-10">
      <nav
        aria-label={labels.stages}
        className="col-span-4 hidden md:col-span-8 lg:sticky lg:top-28 lg:col-span-3 lg:block lg:self-start"
      >
        <div className="relative pl-6">
          <span
            aria-hidden="true"
            className="absolute top-1 bottom-1 left-[5px] w-px bg-line-strong"
          />
          <motion.span
            aria-hidden="true"
            style={{ scaleY: reduce ? 1 : fill }}
            className="absolute top-1 bottom-1 left-[5px] w-px origin-top bg-accent"
          />
          <ol className="flex flex-col gap-5">
            {stages.map((s, i) => (
              <li key={s.id} className="relative">
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute top-1.5 -left-6 size-[11px] rounded-full border transition-colors",
                    active === s.id ? "border-accent bg-accent" : "border-line-strong bg-surface",
                  )}
                />
                <a
                  href={`#stage-${s.id}`}
                  aria-current={active === s.id ? "step" : undefined}
                  className={cn(
                    "text-sm block transition-colors",
                    active === s.id ? "font-medium text-fg" : "text-muted hover:text-fg",
                  )}
                >
                  <span className="mr-2 font-mono text-xs">{String(i + 1).padStart(2, "0")}</span>
                  {s.title}
                </a>
              </li>
            ))}
          </ol>
        </div>
      </nav>

      <ol
        ref={container}
        className="col-span-4 flex flex-col md:col-span-8 lg:col-span-8 lg:col-start-5"
      >
        {stages.map((s, i) => (
          <li
            key={s.id}
            id={`stage-${s.id}`}
            aria-labelledby={`stage-${s.id}-title`}
            className="scroll-mt-28 border-t border-line-strong py-12 first:border-t-0 first:pt-0 md:py-16"
          >
            <motion.div
              // Movement only: text stays at full opacity so contrast never drops.
              initial={reduce ? false : { y: 32 }}
              whileInView={reduce ? undefined : { y: 0 }}
              viewport={{ once: true, margin: "-20% 0px" }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="eyebrow text-accent-ink">
                {labels.stage} {String(i + 1).padStart(2, "0")}
              </p>
              <h2 id={`stage-${s.id}-title`} className="mt-3 font-display text-5xl">
                {s.title}
              </h2>
              <p className="mt-4 text-xl">{s.summary}</p>
              <p className="mt-4 max-w-prose text-muted">{s.detail}</p>
              <div className="mt-8 grid gap-8 sm:grid-cols-2">
                <div>
                  <h3 className="eyebrow text-muted">{labels.outputs}</h3>
                  <ul className="mt-3 flex flex-col gap-2">
                    {s.outputs.map((o) => (
                      <li key={o} className="flex gap-2">
                        <Check
                          aria-hidden="true"
                          className="mt-1 size-4 shrink-0 text-accent-ink"
                        />
                        {o}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="eyebrow text-muted">{labels.services}</h3>
                  <ul className="mt-3 flex flex-col gap-2">
                    {s.services.map((svc) => (
                      <li key={svc.slug}>
                        <Link
                          href={`/services/${svc.slug}`}
                          className="group inline-flex items-center gap-1.5 underline-offset-4 hover:underline"
                        >
                          {svc.name}
                          <ArrowRight
                            aria-hidden="true"
                            className="size-3.5 transition-transform group-hover:translate-x-0.5"
                          />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </li>
        ))}
      </ol>
    </div>
  );
}
