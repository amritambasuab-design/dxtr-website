import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Info } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { ServiceIcon } from "@/components/service-icon";
import { Button } from "@/components/ui/button";
import { CtaBand } from "@/components/ui/cta-band";
import { Section } from "@/components/ui/layout";
import { PlaceholderText } from "@/components/ui/placeholder";
import { home } from "@/content/home";
import { serviceGroups, serviceOrder, services, servicesHub } from "@/content/services";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  ...servicesHub.seo,
  path: "/services",
});

export default function ServicesPage() {
  const { hero } = servicesHub;
  return (
    <>
      <PageHero
        crumbs={[{ name: "Services", path: "/services" }]}
        eyebrow={hero.eyebrow}
        title={hero.title}
        lead={hero.lead}
        actions={
          <Button href="/india-entry-journey" variant="secondary">
            See how they fit together
          </Button>
        }
      />

      {serviceOrder.map((g, gi) => (
        <Section
          key={g}
          tone={gi % 2 === 1 ? "alt" : "light"}
          spacing="compact"
          journey
          labelledBy={`group-${g}`}
        >
          <div className="grid-page gap-y-8">
            <div className="col-span-4 md:col-span-8 lg:col-span-4">
              <p className="eyebrow text-muted tabular-nums">0{gi + 1}</p>
              <h2 id={`group-${g}`} className="mt-3 font-display text-5xl">
                {serviceGroups[g].label}
              </h2>
              <p className="mt-4 max-w-xs text-muted">{serviceGroups[g].description}</p>
            </div>
            <ul className="col-span-4 border-t border-line-strong md:col-span-8 lg:col-span-8">
              {services
                .filter((s) => s.group === g)
                .map((s) => (
                  <li key={s.slug} className="border-b border-line">
                    <Link
                      href={`/services/${s.slug}`}
                      className="group grid grid-cols-[auto_1fr_auto] items-start gap-5 py-7"
                    >
                      <ServiceIcon name={s.icon} className="mt-1 size-7 text-accent-ink" />
                      <span>
                        <span className="block text-xl font-medium tracking-[-0.01em] group-hover:underline group-hover:decoration-accent-ink group-hover:underline-offset-4">
                          {s.name}
                        </span>
                        <span className="mt-2 block max-w-prose text-muted">
                          <PlaceholderText text={s.summary} />
                        </span>
                      </span>
                      <ArrowRight
                        aria-hidden="true"
                        className="mt-1.5 size-5 text-accent-ink transition-transform duration-500 group-hover:translate-x-1"
                        strokeWidth={1.5}
                      />
                    </Link>
                  </li>
                ))}
            </ul>
          </div>
        </Section>
      ))}

      <Section spacing="compact" labelledBy="regulated-title">
        <div className="flex max-w-3xl gap-4 rounded-md border border-line-strong p-6">
          <Info aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-accent-ink" />
          <div>
            <h2 id="regulated-title" className="font-medium">
              Licensed professional services
            </h2>
            <p className="mt-2 text-muted">{servicesHub.regulatedNote}</p>
          </div>
        </div>
      </Section>

      <CtaBand {...home.cta} />
    </>
  );
}
