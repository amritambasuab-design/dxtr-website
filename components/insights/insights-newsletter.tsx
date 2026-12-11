import { NewsletterForm } from "@/components/forms/newsletter-form";
import { Section } from "@/components/ui/layout";
import { insightsCopy as copy } from "@/content/insights";
import { footer } from "@/content/navigation";

/** Newsletter band shown at the foot of Insights pages. */
export function InsightsNewsletter() {
  return (
    <Section tone="alt" spacing="compact" labelledBy="newsletter-title">
      <div className="grid-page gap-y-8">
        <div className="col-span-4 md:col-span-8 lg:col-span-5">
          <h2 id="newsletter-title" className="font-display text-4xl">
            {copy.newsletter.title}
          </h2>
          <p className="mt-4 text-muted">{copy.newsletter.body}</p>
        </div>
        <NewsletterForm
          emailLabel={footer.newsletter.emailLabel}
          submitLabel={footer.newsletter.submit}
          className="col-span-4 md:col-span-8 lg:col-span-6 lg:col-start-7"
        />
      </div>
    </Section>
  );
}
