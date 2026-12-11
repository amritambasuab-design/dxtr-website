import type { Metadata } from "next";
import { Suspense } from "react";
import { JobList } from "@/components/careers/job-list";
import { PageHero } from "@/components/layout/page-hero";
import { JourneySteps } from "@/components/ui/journey-line";
import { Section } from "@/components/ui/layout";
import { PlaceholderText } from "@/components/ui/placeholder";
import { SkeletonGrid } from "@/components/ui/states";
import { SectionHeader } from "@/components/ui/typography";
import { careersPage as copy } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ ...copy.seo, path: "/careers" });

export default function CareersPage({ searchParams }: PageProps<"/careers">) {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Careers", path: "/careers" }]}
        eyebrow={copy.hero.eyebrow}
        title={copy.hero.title}
        lead={copy.hero.lead}
      />
      <Section spacing="none" className="pb-section" labelledBy="roles-title">
        <h2 id="roles-title" className="mb-6 font-display text-4xl">
          Open roles
        </h2>
        <Suspense fallback={<SkeletonGrid count={3} label="Loading roles" />}>
          <JobList searchParams={searchParams} />
        </Suspense>
      </Section>
      <Section tone="dark" labelledBy="hire-title">
        <SectionHeader title={copy.howWeHire.title} id="hire-title" className="mb-12" />
        <JourneySteps steps={copy.howWeHire.steps} />
        <p className="mt-12 max-w-prose text-xs opacity-80">
          <PlaceholderText text={copy.equalOpportunity} />
        </p>
      </Section>
    </>
  );
}
