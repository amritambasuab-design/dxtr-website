import type { Metadata } from "next";
import { Suspense } from "react";
import { OfficeList } from "@/components/about/office-list";
import { PageHero } from "@/components/layout/page-hero";
import { CtaBand } from "@/components/ui/cta-band";
import { Section } from "@/components/ui/layout";
import { ImageSlot, Placeholder, PlaceholderText } from "@/components/ui/placeholder";
import { SkeletonGrid } from "@/components/ui/states";
import { SectionHeader } from "@/components/ui/typography";
import { home } from "@/content/home";
import { aboutPage as copy } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ ...copy.seo, path: "/about" });

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "About", path: "/about" }]}
        eyebrow={copy.hero.eyebrow}
        title={copy.hero.title}
        lead={copy.hero.lead}
      />

      <Section spacing="compact" labelledBy="story-title">
        <div className="grid-page gap-y-8">
          <h2
            id="story-title"
            className="col-span-4 font-display text-5xl md:col-span-8 lg:col-span-4"
          >
            {copy.story.title}
          </h2>
          <div className="col-span-4 flex max-w-prose flex-col gap-5 text-lg md:col-span-8 lg:col-span-7 lg:col-start-6">
            {copy.story.body.map((p) => (
              <p key={p}>
                <PlaceholderText text={p} />
              </p>
            ))}
          </div>
        </div>
      </Section>

      <Section tone="alt" labelledBy="principles-title">
        <SectionHeader title={copy.principles.title} id="principles-title" className="mb-12" />
        <ul className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {copy.principles.items.map((p, i) => (
            <li key={p.title} className="border-t border-line-strong pt-5">
              <p className="font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-3 text-xl font-medium">{p.title}</h3>
              <p className="mt-2 text-muted">{p.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section labelledBy="leadership-title">
        <SectionHeader
          title={copy.leadership.title}
          id="leadership-title"
          lead={<PlaceholderText text={copy.leadership.note} />}
          className="mb-12"
        />
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {copy.leadership.people.map((p, i) => (
            <li key={i} className="flex flex-col gap-4">
              <ImageSlot label="Leadership portrait" ratio="4/5" />
              <div>
                <p className="text-lg font-medium">
                  <Placeholder>{p.name}</Placeholder>
                </p>
                <p className="text-muted">
                  <Placeholder>{p.role}</Placeholder>
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="alt" labelledBy="offices-title">
        <SectionHeader title={copy.offices.title} id="offices-title" className="mb-12" />
        <Suspense fallback={<SkeletonGrid count={2} />}>
          <OfficeList />
        </Suspense>
      </Section>

      <CtaBand {...home.cta} />
    </>
  );
}
