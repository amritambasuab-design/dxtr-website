"use client";

import Link from "next/link";
import { useId, useMemo, useState } from "react";
import { ArrowRight, RotateCcw } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ServiceIcon } from "@/components/service-icon";
import { buttonClasses } from "@/components/ui/button";
import type { home, navigatorRules as Rules } from "@/content/home";
import type { ServiceIcon as IconName } from "@/content/services";
import { cn } from "@/lib/cn";

type Copy = (typeof home)["navigator"];
type StageId = keyof (typeof Rules)["stage"];
type NeedId = keyof (typeof Rules)["need"];
type SlimService = { slug: string; name: string; summary: string; icon: IconName };

type Props = {
  copy: Copy;
  rules: typeof Rules;
  services: SlimService[];
};

/**
 * India Entry Navigator: two questions, then a suggested starting set of services.
 * Runs entirely in the browser; nothing is stored or sent.
 */
export function EntryNavigator({ copy, rules, services }: Props) {
  const [stage, setStage] = useState<StageId | null>(null);
  const [needs, setNeeds] = useState<NeedId[]>([]);
  const reduce = useReducedMotion();
  const id = useId();

  const results = useMemo(() => {
    if (!stage) return [];
    const picks = new Map<string, string>();
    for (const n of needs) {
      const label = copy.needs.find((x) => x.id === n)?.label ?? "";
      if (!picks.has(rules.need[n])) picks.set(rules.need[n], `You need: ${label.toLowerCase()}`);
    }
    for (const slug of rules.stage[stage]) {
      if (!picks.has(slug)) picks.set(slug, "Usually comes first at your stage");
    }
    return [...picks.entries()].slice(0, 4).flatMap(([slug, reason]) => {
      const s = services.find((x) => x.slug === slug);
      return s ? [{ ...s, reason }] : [];
    });
  }, [stage, needs, rules, services, copy.needs]);

  const toggleNeed = (n: NeedId) =>
    setNeeds((cur) => (cur.includes(n) ? cur.filter((x) => x !== n) : [...cur, n]));

  const ctaHref = `/book-a-consultation?services=${results.map((r) => r.slug).join(",")}`;

  return (
    <div className="grid-page gap-y-10">
      <div className="col-span-4 flex flex-col gap-10 md:col-span-8 lg:col-span-6">
        <fieldset>
          <legend className="text-lg font-medium">
            <span className="mr-3 eyebrow text-accent-ink">01</span>
            {copy.stageQuestion}
          </legend>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            {copy.stages.map((s) => (
              <label
                key={s.id}
                className={cn(
                  "flex cursor-pointer items-start gap-3 rounded-md border p-4 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent-ink",
                  stage === s.id
                    ? "border-accent-ink bg-accent-ink/10"
                    : "border-line-strong hover:border-fg",
                )}
              >
                <input
                  type="radio"
                  name={`${id}-stage`}
                  value={s.id}
                  checked={stage === s.id}
                  onChange={() => setStage(s.id as StageId)}
                  className="mt-1 size-4 shrink-0 accent-[var(--accent-ink)]"
                />
                <span>{s.label}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset aria-describedby={`${id}-needs-hint`}>
          <legend className="text-lg font-medium">
            <span className="mr-3 eyebrow text-accent-ink">02</span>
            {copy.needsQuestion}
          </legend>
          <p id={`${id}-needs-hint`} className="mt-1 text-xs text-muted">
            {copy.needsHint}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {copy.needs.map((n) => {
              const on = needs.includes(n.id as NeedId);
              return (
                <label key={n.id} className="cursor-pointer">
                  <input
                    type="checkbox"
                    className="peer sr-only"
                    checked={on}
                    onChange={() => toggleNeed(n.id as NeedId)}
                  />
                  <span className="inline-flex h-10 items-center rounded-full border border-line-strong px-4 text-xs font-medium transition-colors peer-checked:border-accent peer-checked:bg-accent peer-checked:text-on-accent peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent-ink hover:border-fg">
                    {n.label}
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>

        {stage || needs.length ? (
          <button
            type="button"
            onClick={() => {
              setStage(null);
              setNeeds([]);
            }}
            className={buttonClasses("ghost", "md", "-ml-3 self-start")}
          >
            <RotateCcw aria-hidden="true" className="size-4" />
            {copy.reset}
          </button>
        ) : null}
      </div>

      <div className="col-span-4 md:col-span-8 lg:col-span-5 lg:col-start-8">
        <div
          aria-live="polite"
          className="rounded-lg border border-line bg-raised p-6 shadow-md md:p-8"
        >
          <h3 className="font-display text-3xl">{copy.resultTitle}</h3>
          {results.length === 0 ? (
            <p className="mt-4 text-muted">{copy.resultEmpty}</p>
          ) : (
            <>
              <ol className="mt-6 flex flex-col">
                <AnimatePresence initial={false} mode="popLayout">
                  {results.map((r, i) => (
                    <motion.li
                      key={r.slug}
                      layout={!reduce}
                      initial={reduce ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduce ? undefined : { opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="relative border-t border-line py-4 pl-10 first:border-t-0"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute top-4 left-0 grid size-7 place-items-center rounded-full border border-accent-ink text-2xs font-medium text-accent-ink tabular-nums"
                      >
                        {i + 1}
                      </span>
                      <Link
                        href={`/services/${r.slug}`}
                        className="group inline-flex items-center gap-2 font-medium"
                      >
                        <ServiceIcon name={r.icon} className="size-4 text-accent-ink" />
                        <span className="underline decoration-line-strong underline-offset-4 group-hover:decoration-accent-ink">
                          {r.name}
                        </span>
                      </Link>
                      <p className="mt-1 text-xs text-muted">{r.reason}</p>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ol>
              <p className="mt-6 border-t border-line pt-4 text-xs text-muted">{copy.resultNote}</p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link href={ctaHref} className={buttonClasses("primary")}>
                  {copy.cta}
                  <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
                <Link href="/india-entry-journey" className={buttonClasses("secondary")}>
                  {copy.journeyLink}
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
