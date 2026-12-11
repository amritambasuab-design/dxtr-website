import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { JsonLd } from "@/components/seo/json-ld";
import { Section, type Tone } from "@/components/ui/layout";
import { LineGrid } from "@/components/ui/patterns";
import { Eyebrow, Heading, Lead } from "@/components/ui/typography";
import { breadcrumbJsonLd } from "@/lib/seo";
import { cn } from "@/lib/cn";

export type Crumb = { name: string; path: string };

/** Visible breadcrumb trail plus BreadcrumbList structured data. The last crumb is the current page. */
export function Breadcrumbs({ items, className }: { items: Crumb[]; className?: string }) {
  const trail = [{ name: "Home", path: "/" }, ...items];
  return (
    <>
      <nav aria-label="Breadcrumb" className={cn("text-xs", className)}>
        <ol className="flex flex-wrap items-center gap-1.5 text-muted">
          {trail.map((c, i) => {
            const last = i === trail.length - 1;
            return (
              <li key={c.path} className="flex items-center gap-1.5">
                {last ? (
                  <span aria-current="page" className="text-fg">
                    {c.name}
                  </span>
                ) : (
                  <>
                    <Link
                      href={c.path}
                      className="hover:text-fg hover:underline hover:underline-offset-4"
                    >
                      {c.name}
                    </Link>
                    <ChevronRight aria-hidden="true" className="size-3.5" />
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <JsonLd data={breadcrumbJsonLd(trail)} />
    </>
  );
}

type PageHeroProps = {
  crumbs: Crumb[];
  eyebrow?: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  actions?: ReactNode;
  aside?: ReactNode;
  tone?: Tone;
  id?: string;
  children?: ReactNode;
};

/** Opening section for inner pages: breadcrumbs, H1, lead and optional actions or aside. */
export function PageHero({
  crumbs,
  eyebrow,
  title,
  lead,
  actions,
  aside,
  tone = "light",
  id = "page-title",
  children,
}: PageHeroProps) {
  return (
    <Section
      tone={tone}
      labelledBy={id}
      className="overflow-hidden pt-10 md:pt-14"
      spacing="compact"
    >
      <LineGrid className={tone === "dark" ? "text-white/[0.06]" : "text-line"} />
      <div className="relative">
        <Breadcrumbs items={crumbs} />
        <div className="mt-10 grid-page gap-y-10 md:mt-14">
          <div
            className={cn("col-span-4 md:col-span-8", aside ? "lg:col-span-7" : "lg:col-span-9")}
          >
            {eyebrow ? <Eyebrow className="mb-5">{eyebrow}</Eyebrow> : null}
            <Heading level={1} size="xl" id={id}>
              {title}
            </Heading>
            {lead ? <Lead className="mt-6">{lead}</Lead> : null}
            {actions ? <div className="mt-8 flex flex-wrap gap-3">{actions}</div> : null}
          </div>
          {aside ? (
            <div className="col-span-4 md:col-span-8 lg:col-span-4 lg:col-start-9 lg:self-end">
              {aside}
            </div>
          ) : null}
        </div>
        {children}
      </div>
    </Section>
  );
}
