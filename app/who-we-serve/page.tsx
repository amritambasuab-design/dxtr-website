import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { CtaBand } from "@/components/ui/cta-band";
import { Section } from "@/components/ui/layout";
import { PlaceholderText } from "@/components/ui/placeholder";
import { home } from "@/content/home";
import { whoWeServePage as copy } from "@/content/pages";
import { getService } from "@/content/services";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ ...copy.seo, path: "/who-we-serve" });

export default function WhoWeServePage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Who we serve", path: "/who-we-serve" }]}
        eyebrow={copy.hero.eyebrow}
        title={copy.hero.title}
        lead={copy.hero.lead}
      />

      <Section spacing="none" className="pb-section">
        <ol className="flex flex-col">
          {copy.audiences.map((a, i) => (
            <li
              key={a.id}
              id={a.id}
              className="grid-page scroll-mt-28 gap-y-6 border-t border-line-strong py-12 md:py-16"
            >
              <p className="col-span-4 font-mono text-xs text-muted md:col-span-1">
                {String(i + 1).padStart(2, "0")}
              </p>
              <div className="col-span-4 md:col-span-7 lg:col-span-5">
                <h2 className="font-display text-4xl">{a.title}</h2>
                <p className="mt-4 text-lg text-muted">{a.body}</p>
              </div>
              <div className="col-span-4 grid gap-8 sm:grid-cols-2 md:col-span-8 md:col-start-2 lg:col-span-5 lg:col-start-8">
                <div>
                  <h3 className="eyebrow text-muted">Typical needs</h3>
                  <ul className="mt-4 flex flex-col gap-2">
                    {a.needs.map((n) => (
                      <li key={n} className="flex gap-2">
                        <Check
                          aria-hidden="true"
                          className="mt-1 size-4 shrink-0 text-accent-ink"
                        />
                        {n}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="eyebrow text-muted">Relevant services</h3>
                  <ul className="mt-4 flex flex-col gap-2">
                    {a.services.map((slug) => {
                      const s = getService(slug);
                      return s ? (
                        <li key={slug}>
                          <Link
                            href={`/services/${slug}`}
                            className="group inline-flex items-center gap-1.5 underline-offset-4 hover:underline"
                          >
                            {s.shortName}
                            <ArrowRight
                              aria-hidden="true"
                              className="size-3.5 transition-transform group-hover:translate-x-0.5"
                            />
                          </Link>
                        </li>
                      ) : null;
                    })}
                  </ul>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="alt" spacing="compact" labelledBy="sectors-title">
        <div className="grid-page gap-y-6">
          <h2
            id="sectors-title"
            className="col-span-4 font-display text-4xl md:col-span-8 lg:col-span-4"
          >
            {copy.sectorsTitle}
          </h2>
          <div className="col-span-4 flex flex-col gap-4 md:col-span-8 lg:col-span-7 lg:col-start-6">
            <p>
              <PlaceholderText text={copy.sectorsNote} />
            </p>
            <p>
              <PlaceholderText text={copy.evidenceNote} />
            </p>
          </div>
        </div>
      </Section>

      <CtaBand {...home.cta} />
    </>
  );
}
