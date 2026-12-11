import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, Mail } from "lucide-react";
import { RichContent } from "@/components/insights/rich-content";
import { PageHero } from "@/components/layout/page-hero";
import { JsonLd } from "@/components/seo/json-ld";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/layout";
import { PlaceholderText, containsPlaceholder } from "@/components/ui/placeholder";
import { careersPage as copy } from "@/content/pages";
import { site } from "@/content/site";
import { formatDate } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";
import { getJobBySlug, listJobs } from "@/lib/wix/cms";

const PLACEHOLDER = "__none__";

export async function generateStaticParams() {
  const res = await listJobs();
  const slugs = res.status === "ok" ? res.data.map((j) => j.slug) : [];
  return slugs.length ? slugs.map((slug) => ({ slug })) : [{ slug: PLACEHOLDER }];
}

export async function generateMetadata({
  params,
}: PageProps<"/careers/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const res = await getJobBySlug(slug);
  const job = res.status === "ok" ? res.data : null;
  if (!job) return {};
  return pageMetadata({
    title: job.title,
    description: job.summary,
    path: `/careers/${job.slug}`,
    // Sample roles must never reach search engines.
    noIndex: containsPlaceholder(job.title),
  });
}

export default async function JobPage({ params }: PageProps<"/careers/[slug]">) {
  const { slug } = await params;
  if (slug === PLACEHOLDER) notFound();
  const res = await getJobBySlug(slug);
  if (res.status === "error") throw new Error("Role could not be loaded");
  const job = res.data;
  if (!job) notFound();

  const applyHref = job.applyUrl?.startsWith("https://")
    ? job.applyUrl
    : job.applyEmail && !containsPlaceholder(job.applyEmail)
      ? `mailto:${job.applyEmail}?subject=${encodeURIComponent(`Application: ${job.title}`)}`
      : null;

  return (
    <>
      <PageHero
        crumbs={[
          { name: "Careers", path: "/careers" },
          { name: job.title, path: `/careers/${job.slug}` },
        ]}
        eyebrow={<PlaceholderText text={`${job.jobFunction} · ${job.location}`} />}
        title={<PlaceholderText text={job.title} />}
        lead={job.summary}
        actions={
          applyHref ? (
            <Button href={applyHref} icon="none">
              <Mail aria-hidden="true" className="size-4" />
              {copy.apply}
            </Button>
          ) : (
            <p className="text-muted">
              {copy.apply}: <PlaceholderText text={job.applyEmail ?? "[CAREERS EMAIL]"} />
            </p>
          )
        }
      />
      <Section spacing="none" className="pb-section">
        <div className="grid-page gap-y-10">
          <dl className="col-span-4 grid grid-cols-2 gap-6 self-start md:col-span-8 lg:col-span-3 lg:grid-cols-1">
            {[
              ["Function", job.jobFunction],
              ["Location", job.location],
              ["Type", job.employmentType],
              ["Working pattern", job.workMode],
              ["Posted", job.postedAt ? formatDate(job.postedAt) : undefined],
            ]
              .filter((r): r is [string, string] => Boolean(r[1]))
              .map(([k, val]) => (
                <div key={k}>
                  <dt className="eyebrow text-muted">{k}</dt>
                  <dd className="mt-1">
                    <PlaceholderText text={val} />
                  </dd>
                </div>
              ))}
          </dl>
          <div className="col-span-4 md:col-span-8 lg:col-span-7 lg:col-start-5">
            {job.description ? (
              <RichContent content={job.description} fallbackText={job.summary} />
            ) : (
              <p className="text-lg">{job.summary}</p>
            )}
            <div className="mt-12">
              <Button href="/careers" variant="link" icon="none">
                <ArrowLeft aria-hidden="true" className="size-4" />
                {copy.backToRoles}
              </Button>
            </div>
          </div>
        </div>
      </Section>
      {containsPlaceholder(job.title) ? null : (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "JobPosting",
            title: job.title,
            description: job.summary,
            datePosted: job.postedAt,
            employmentType: job.employmentType.toUpperCase().replace(/[^A-Z]+/g, "_"),
            hiringOrganization: { "@type": "Organization", name: site.name, sameAs: site.url },
            jobLocation: {
              "@type": "Place",
              address: {
                "@type": "PostalAddress",
                addressLocality: job.location,
                addressCountry: "IN",
              },
            },
          }}
        />
      )}
    </>
  );
}
