import { Button, Eyebrow, Heading, Lead, Section } from "@/components/ui";
import { site } from "@/content/site";

// Temporary holding page. The full Home page is built in Phase 4.
export default function HomePage() {
  return (
    <main id="main">
      <Section tone="dark" className="min-h-dvh" labelledBy="home-title">
        <Eyebrow>{site.name}</Eyebrow>
        <Heading level={1} size="xl" id="home-title" className="mt-6 max-w-4xl">
          {site.tagline}
        </Heading>
        <Lead className="mt-6">{site.description}</Lead>
        <div className="mt-10">
          <Button href="/styleguide">View the design system</Button>
        </div>
      </Section>
    </main>
  );
}
