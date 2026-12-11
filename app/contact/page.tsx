import type { Metadata } from "next";
import { Suspense } from "react";
import { Mail, Phone } from "lucide-react";
import { OfficeList } from "@/components/about/office-list";
import { EnquiryForm } from "@/components/forms/enquiry-form";
import { PageHero } from "@/components/layout/page-hero";
import { Section } from "@/components/ui/layout";
import { PlaceholderText } from "@/components/ui/placeholder";
import { Skeleton } from "@/components/ui/states";
import { footer } from "@/content/navigation";
import { contactPage as copy } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ ...copy.seo, path: "/contact" });

export default function ContactPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Contact", path: "/contact" }]}
        eyebrow={copy.hero.eyebrow}
        title={copy.hero.title}
        lead={copy.hero.lead}
      />
      <Section spacing="none" className="pb-section">
        <div className="grid-page gap-y-14">
          <div className="col-span-4 md:col-span-8 lg:col-span-7">
            <EnquiryForm kind="contact" submitLabel={copy.submit} sendingLabel={copy.sending} />
          </div>
          <aside
            aria-labelledby="contact-details"
            className="col-span-4 flex flex-col gap-8 md:col-span-8 lg:col-span-4 lg:col-start-9"
          >
            <h2 id="contact-details" className="font-display text-3xl">
              {copy.details.title}
            </h2>
            <dl className="flex flex-col gap-4">
              <div>
                <dt className="flex items-center gap-2 text-xs text-muted">
                  <Mail aria-hidden="true" className="size-4 text-accent-ink" />
                  {copy.details.email}
                </dt>
                <dd className="mt-1 pl-6">
                  <PlaceholderText text={footer.contact.email} />
                </dd>
              </div>
              <div>
                <dt className="flex items-center gap-2 text-xs text-muted">
                  <Phone aria-hidden="true" className="size-4 text-accent-ink" />
                  {copy.details.phone}
                </dt>
                <dd className="mt-1 pl-6">
                  <PlaceholderText text={footer.contact.phone} />
                </dd>
              </div>
            </dl>
            <div>
              <h3 className="mb-4 eyebrow text-muted">{copy.details.offices}</h3>
              <Suspense fallback={<Skeleton className="h-40" />}>
                <OfficeList compact />
              </Suspense>
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}
