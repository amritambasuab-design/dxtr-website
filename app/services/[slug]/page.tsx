import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { RegulatoryNotice } from "@/components/compliance/regulatory-notice";
import { PageHero } from "@/components/layout/page-hero";
import { ServiceIcon } from "@/components/service-icon";
import { JsonLd } from "@/components/seo/json-ld";
import { Accordion } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CtaBand } from "@/components/ui/cta-band";
import { JourneySteps } from "@/components/ui/journey-line";
import { Section } from "@/components/ui/layout";
import { PlaceholderText } from "@/components/ui/placeholder";
import { Eyebrow, Heading, SectionHeader } from "@/components/ui/typography";
import { getService, serviceGroups, services } from "@/content/services";
import { absoluteUrl, faqJsonLd, pageMetadata } from "@/lib/seo";
import { site } from "@/content/site";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return pageMetadata({ ...service.seo, path: `/services/${slug}` });
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const related = service.related.map(getService).filter((s) => s !== undefined);
  const regulated = Boolean(service.regulated);
  // Legal pages stay strictly informational (Bar Council of India rules): no persuasive CTA wording.
  const isLegal = service.slug === "legal-and-ip";

  return (
    <>
      <PageHero
        crumbs={[
          { name: "Services", path: "/services" },
          { name: service.name, path: `/services/${service.slug}` },
        ]}
        eyebrow={
          <span className="inline-flex items-center gap-2">
            <ServiceIcon name={service.icon} className="size-4" />
            {serviceGroups[service.group].label} · {service.hero.eyebrow}
          </span>
        }
        title={<PlaceholderText text={service.hero.title} />}
        lead={<PlaceholderText text={service.hero.lead} />}
        actions={
          isLegal ? (
            <Button href="/contact" variant="secondary">
              Contact us
            </Button>
          ) : (
            <>
              <Button href={`/book-a-consultation?services=${service.slug}`}>
                Book a consultation
              </Button>
              <Button href="#faqs" variant="secondary">
                Questions and answers
              </Button>
            </>
          )
        }
      >
        {service.regulated ? (
          <RegulatoryNotice regulation={service.regulated} className="mt-12 max-w-3xl" />
        ) : null}
      </PageHero>

      {/* Overview */}
      <Section journey labelledBy="overview-title">
        <div className="grid-page gap-y-8">
          <div className="col-span-4 md:col-span-8 lg:col-span-4">
            <Eyebrow className="mb-5">Overview</Eyebrow>
            <Heading level={2} size="md" id="overview-title">
              {regulated ? "What this covers" : "Why it matters"}
            </Heading>
          </div>
          <div className="col-span-4 flex flex-col gap-5 text-lg md:col-span-8 lg:col-span-7 lg:col-start-6">
            {service.overview.map((p) => (
              <p key={p}>
                <PlaceholderText text={p} />
              </p>
            ))}
          </div>
        </div>
      </Section>

      {/* Capabilities */}
      <Section tone="alt" journey labelledBy="capabilities-title">
        <SectionHeader
          eyebrow="What we do"
          title={regulated ? "Scope" : "What the service includes"}
          id="capabilities-title"
          className="mb-12"
        />
        <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {service.capabilities.map((c, i) => (
            <li key={c.title} className="flex">
              <Card
                variant="raised"
                eyebrow={String(i + 1).padStart(2, "0")}
                title={c.title}
                className="w-full"
              >
                <PlaceholderText text={c.body} />
              </Card>
            </li>
          ))}
        </ol>
      </Section>

      {/* Approach */}
      <Section tone="dark" labelledBy="approach-title">
        <SectionHeader
          eyebrow="How it works"
          title="Our approach"
          id="approach-title"
          className="mb-14"
        />
        <JourneySteps steps={service.approach.map((a) => ({ label: a.label, detail: a.detail }))} />
      </Section>

      {/* Deliverables and who it is for */}
      <Section journey labelledBy="deliverables-title">
        <div className="grid-page gap-y-14">
          <div className="col-span-4 md:col-span-8 lg:col-span-5">
            <Eyebrow className="mb-5">What you receive</Eyebrow>
            <Heading level={2} size="md" id="deliverables-title">
              Deliverables
            </Heading>
            <ul className="mt-8 flex flex-col gap-4">
              {service.deliverables.map((d) => (
                <li key={d} className="flex gap-3">
                  <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-accent-ink" />
                  <span>
                    <PlaceholderText text={d} />
                  </span>
                </li>
              ))}
            </ul>
          </div>
          {service.whoFor.length ? (
            <div className="col-span-4 md:col-span-8 lg:col-span-6 lg:col-start-7">
              <Eyebrow className="mb-5">Who it is for</Eyebrow>
              <ul className="flex flex-col">
                {service.whoFor.map((w) => (
                  <li key={w.title} className="border-t border-line py-6 first:border-line-strong">
                    <h3 className="text-lg font-medium">{w.title}</h3>
                    <p className="mt-2 text-muted">{w.body}</p>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </Section>

      {/* FAQs */}
      <Section tone="alt" id="faqs" labelledBy="faqs-title">
        <div className="grid-page gap-y-10">
          <div className="col-span-4 md:col-span-8 lg:col-span-4">
            <Eyebrow className="mb-5">Questions and answers</Eyebrow>
            <Heading level={2} size="md" id="faqs-title">
              Frequently asked questions
            </Heading>
            {regulated ? null : (
              <p className="mt-6 text-muted">
                General information only. Your situation may differ, so please speak to us before
                acting on it.
              </p>
            )}
          </div>
          <div className="col-span-4 md:col-span-8 lg:col-span-7 lg:col-start-6">
            <Accordion
              groupName={`faq-${service.slug}`}
              items={service.faqs.map((f) => ({
                id: f.id,
                question: f.question,
                answer: <PlaceholderText text={f.answer} />,
              }))}
            />
          </div>
        </div>
        <JsonLd data={faqJsonLd(service.faqs)} />
      </Section>

      {/* Related */}
      <Section labelledBy="related-title" spacing="compact">
        <SectionHeader
          eyebrow="Related services"
          title="Often combined with"
          id="related-title"
          size="sm"
          className="mb-10"
        />
        <ul className="grid gap-5 md:grid-cols-3">
          {related.map((r) => (
            <li key={r.slug} className="flex">
              <Card
                href={`/services/${r.slug}`}
                title={r.name}
                icon={<ServiceIcon name={r.icon} />}
                className="w-full"
              >
                <PlaceholderText text={r.summary} />
              </Card>
            </li>
          ))}
        </ul>
      </Section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: service.name,
          description: service.seo.description,
          url: absoluteUrl(`/services/${service.slug}`),
          areaServed: "IN",
          provider: { "@type": "Organization", name: site.name, url: site.url },
        }}
      />

      {isLegal ? (
        <CtaBand
          title="Questions about your India set-up?"
          body="Contact DXTR Solutions for information about how we coordinate the different parts of an India set-up."
          primary={{ label: "Contact us", href: "/contact" }}
        />
      ) : (
        <CtaBand
          eyebrow="Next step"
          title={`Talk to us about ${service.shortName.toLowerCase()}.`}
          body="A first consultation helps you understand the steps, the order they happen in and what we would need from you."
          primary={{
            label: "Book a consultation",
            href: `/book-a-consultation?services=${service.slug}`,
          }}
          secondary={{ label: "See the full journey", href: "/india-entry-journey" }}
        />
      )}
    </>
  );
}
