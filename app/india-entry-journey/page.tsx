import type { Metadata } from "next";
import { JourneyScroll, type JourneyStageView } from "@/components/journey/journey-scroll";
import { PageHero } from "@/components/layout/page-hero";
import { JourneySteps } from "@/components/ui/journey-line";
import { CtaBand } from "@/components/ui/cta-band";
import { Section } from "@/components/ui/layout";
import { PlaceholderText } from "@/components/ui/placeholder";
import { home } from "@/content/home";
import { journeyPage as copy } from "@/content/pages";
import { getService } from "@/content/services";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ ...copy.seo, path: "/india-entry-journey" });

const stages: JourneyStageView[] = copy.stages.map((s) => ({
  ...s,
  services: s.services.flatMap((slug) => {
    const svc = getService(slug);
    return svc ? [{ slug, name: svc.shortName }] : [];
  }),
}));

export default function JourneyPage() {
  return (
    <>
      <PageHero
        tone="dark"
        crumbs={[{ name: "India Entry Journey", path: "/india-entry-journey" }]}
        eyebrow={copy.hero.eyebrow}
        title={copy.hero.title}
        lead={copy.hero.lead}
      >
        <JourneySteps steps={copy.stages.map((s) => ({ label: s.title }))} className="mt-14" />
      </PageHero>

      <Section>
        <JourneyScroll
          stages={stages}
          labels={{
            stages: copy.stagesLabel,
            stage: copy.stageWord,
            services: copy.servicesLabel,
            outputs: copy.outputsLabel,
          }}
        />
        <p className="mt-6 max-w-prose text-xs text-muted">
          <PlaceholderText text={copy.timingNote} />
        </p>
      </Section>

      <CtaBand {...home.cta} />
    </>
  );
}
