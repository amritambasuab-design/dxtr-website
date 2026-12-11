import type { Metadata } from "next";
import { Suspense } from "react";
import { Check } from "lucide-react";
import { EnquiryForm } from "@/components/forms/enquiry-form";
import { PageHero } from "@/components/layout/page-hero";
import { Section } from "@/components/ui/layout";
import { PlaceholderText } from "@/components/ui/placeholder";
import { serviceSlugToOption } from "@/content/forms";
import { consultationPage as copy } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ ...copy.seo, path: "/book-a-consultation" });

export default function ConsultationPage({ searchParams }: PageProps<"/book-a-consultation">) {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Book a consultation", path: "/book-a-consultation" }]}
        eyebrow={copy.hero.eyebrow}
        title={copy.hero.title}
        lead={copy.hero.lead}
      />
      <Section spacing="none" className="pb-section">
        <div className="grid-page gap-y-14">
          <div className="col-span-4 md:col-span-8 lg:col-span-7">
            {/* The form is pre-filled from ?services=, so it waits for the request;
                the fallback is the same form without pre-selection. */}
            <Suspense
              fallback={
                <EnquiryForm
                  kind="consultation"
                  submitLabel={copy.submit}
                  sendingLabel={copy.sending}
                />
              }
            >
              <PrefilledForm searchParams={searchParams} />
            </Suspense>
          </div>
          <aside
            aria-labelledby="expect-title"
            className="col-span-4 md:col-span-8 lg:col-span-4 lg:col-start-9"
          >
            <div className="rounded-md border border-line bg-raised p-6 md:p-8">
              <h2 id="expect-title" className="font-display text-3xl">
                {copy.expect.title}
              </h2>
              <ul className="mt-6 flex flex-col gap-4">
                {copy.expect.items.map((item) => (
                  <li key={item} className="flex gap-3">
                    <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-accent-ink" />
                    <span>
                      <PlaceholderText text={item} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}

async function PrefilledForm({
  searchParams,
}: {
  searchParams: PageProps<"/book-a-consultation">["searchParams"];
}) {
  const sp = await searchParams;
  const raw = Array.isArray(sp.services) ? sp.services.join(",") : (sp.services ?? "");
  const defaults = raw
    .split(",")
    .map((s) => serviceSlugToOption[s.trim()])
    .filter((v): v is NonNullable<typeof v> => Boolean(v));
  return (
    <EnquiryForm
      kind="consultation"
      submitLabel={copy.submit}
      sendingLabel={copy.sending}
      defaultServices={defaults}
    />
  );
}
