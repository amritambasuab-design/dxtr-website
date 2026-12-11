import type { Metadata } from "next";
import { Suspense } from "react";
import { Check, Minus } from "lucide-react";
import { EntryNavigator } from "@/components/home/entry-navigator";
import { PartnerStrip, PartnerStripSkeleton } from "@/components/home/partner-strip";
import { LatestPosts } from "@/components/insights/latest-posts";
import { ServiceIcon } from "@/components/service-icon";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CtaBand } from "@/components/ui/cta-band";
import { JourneySteps } from "@/components/ui/journey-line";
import { Section } from "@/components/ui/layout";
import { ConnectionMap } from "@/components/ui/patterns";
import { Placeholder } from "@/components/ui/placeholder";
import { Reveal } from "@/components/ui/reveal";
import { SkeletonGrid } from "@/components/ui/states";
import { Em, Eyebrow, Heading, Lead, SectionHeader } from "@/components/ui/typography";
import { home, navigatorRules } from "@/content/home";
import { serviceGroups, serviceOrder, services } from "@/content/services";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMetadata({ title: home.seo.title, description: home.seo.description, path: "/" }),
  title: { absolute: home.seo.title },
};

export default function HomePage() {
  const { hero, trust, problem, pillars, navigator, how, why, insights, cta } = home;

  return (
    <>
      {/* Hero */}
      <Section tone="dark" labelledBy="home-title" className="overflow-hidden pt-16 md:pt-24">
        <ConnectionMap className="[mask-image:linear-gradient(to_right,transparent,black_45%)] text-white/40 max-lg:opacity-40" />
        <div className="relative grid-page">
          <div className="col-span-4 md:col-span-8 lg:col-span-8">
            <Eyebrow className="mb-6">{hero.eyebrow}</Eyebrow>
            <Heading level={1} size="display" id="home-title">
              {hero.titleBefore} <Em>{hero.titleEm}</Em> {hero.titleAfter}
            </Heading>
            <Lead className="mt-8 max-w-[36rem]">{hero.lead}</Lead>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button href={hero.primary.href} size="lg">
                {hero.primary.label}
              </Button>
              <Button href={hero.secondary.href} variant="secondary" size="lg">
                {hero.secondary.label}
              </Button>
            </div>
          </div>
        </div>
        <ol className="relative mt-20 grid gap-px overflow-hidden rounded-md border border-line bg-line md:grid-cols-3">
          {hero.stages.map((s, i) => (
            <li
              key={s.label}
              className="flex items-baseline gap-4 bg-surface/90 p-5 backdrop-blur-sm md:p-6"
            >
              <span className="eyebrow text-accent-ink tabular-nums">0{i + 1}</span>
              <span>
                <span className="block text-lg font-medium">{s.label}</span>
                <span className="text-xs text-muted">{s.detail}</span>
              </span>
            </li>
          ))}
        </ol>
      </Section>

      {/* Trust strip */}
      <section aria-label={trust.label} className="border-b border-line py-10">
        <div className="container-page">
          <Suspense fallback={<PartnerStripSkeleton />}>
            <PartnerStrip label={trust.label} empty={trust.empty} />
          </Suspense>
        </div>
      </section>

      {/* The problem */}
      <Section journey labelledBy="problem-title">
        <SectionHeader
          align="split"
          eyebrow={problem.eyebrow}
          title={problem.title}
          lead={problem.lead}
          id="problem-title"
        />
        <div className="mt-14 grid gap-5 md:grid-cols-2">
          <Reveal className="rounded-md border border-line p-6 md:p-8">
            <h3 className="text-lg font-medium text-muted">{problem.without.title}</h3>
            <ul className="mt-6 flex flex-col gap-4">
              {problem.without.points.map((p) => (
                <li key={p} className="flex gap-3 text-muted">
                  <Minus aria-hidden="true" className="mt-1 size-4 shrink-0" />
                  {p}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal
            delay={0.1}
            className="rounded-md border border-accent-ink/40 bg-raised p-6 shadow-md md:p-8"
          >
            <h3 className="text-lg font-medium">{problem.with.title}</h3>
            <ul className="mt-6 flex flex-col gap-4">
              {problem.with.points.map((p) => (
                <li key={p} className="flex gap-3">
                  <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-accent-ink" />
                  {p}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Section>

      {/* Eight pillars */}
      <Section tone="alt" journey labelledBy="pillars-title">
        <SectionHeader
          align="split"
          eyebrow={pillars.eyebrow}
          title={pillars.title}
          lead={pillars.lead}
          id="pillars-title"
          actions={
            <Button href={pillars.link.href} variant="link">
              {pillars.link.label}
            </Button>
          }
        />
        <div className="mt-14 flex flex-col gap-12">
          {serviceOrder.map((g) => (
            <div key={g} className="grid-page gap-y-5">
              <div className="col-span-4 md:col-span-8 lg:col-span-3">
                <p className="eyebrow text-accent-ink">{serviceGroups[g].label}</p>
                <p className="mt-2 text-muted">{serviceGroups[g].description}</p>
              </div>
              <ul className="col-span-4 grid gap-5 md:col-span-8 md:grid-cols-2 lg:col-span-9 lg:grid-cols-3">
                {services
                  .filter((s) => s.group === g)
                  .map((s) => (
                    <li key={s.slug} className="flex">
                      <Card
                        href={`/services/${s.slug}`}
                        title={s.name}
                        icon={<ServiceIcon name={s.icon} />}
                        className="w-full"
                      >
                        {s.summary}
                      </Card>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* India Entry Navigator */}
      <Section journey labelledBy="navigator-title">
        <SectionHeader
          eyebrow={navigator.eyebrow}
          title={navigator.title}
          lead={navigator.lead}
          id="navigator-title"
          className="mb-12"
        />
        <EntryNavigator
          copy={navigator}
          rules={navigatorRules}
          services={services.map(({ slug, name, summary, icon }) => ({
            slug,
            name,
            summary,
            icon,
          }))}
        />
      </Section>

      {/* How we work */}
      <Section tone="dark" labelledBy="how-title">
        <SectionHeader eyebrow={how.eyebrow} title={how.title} id="how-title" className="mb-14" />
        <JourneySteps steps={how.steps} />
      </Section>

      {/* Why DXTR */}
      <Section journey labelledBy="why-title">
        <div className="grid-page gap-y-12">
          <div className="col-span-4 md:col-span-8 lg:col-span-5">
            <Eyebrow className="mb-5">{why.eyebrow}</Eyebrow>
            <Heading level={2} id="why-title">
              {why.title}
            </Heading>
            <p className="mt-8">
              <Placeholder>{why.proof}</Placeholder>
            </p>
          </div>
          <ul className="col-span-4 grid gap-x-8 gap-y-10 sm:grid-cols-2 md:col-span-8 lg:col-span-6 lg:col-start-7">
            {why.points.map((p, i) => (
              <Reveal
                as="li"
                key={p.title}
                delay={i * 0.06}
                className="border-t border-line-strong pt-5"
              >
                <h3 className="text-lg font-medium">{p.title}</h3>
                <p className="mt-2 text-muted">{p.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </Section>

      {/* Latest insights */}
      <Section tone="alt" labelledBy="insights-title">
        <SectionHeader
          align="split"
          eyebrow={insights.eyebrow}
          title={insights.title}
          id="insights-title"
          actions={
            <Button href={insights.link.href} variant="link">
              {insights.link.label}
            </Button>
          }
          className="mb-12"
        />
        <Suspense fallback={<SkeletonGrid count={3} />}>
          <LatestPosts empty={insights.empty} error={insights.error} />
        </Suspense>
      </Section>

      <CtaBand
        eyebrow={cta.eyebrow}
        title={cta.title}
        body={cta.body}
        primary={cta.primary}
        secondary={cta.secondary}
      />
    </>
  );
}
