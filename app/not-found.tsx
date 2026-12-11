import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/layout";
import { LineGrid } from "@/components/ui/patterns";
import { Eyebrow, Heading, Lead } from "@/components/ui/typography";
import { errorCopy } from "@/content/errors";

export const metadata: Metadata = {
  title: errorCopy.notFound.metaTitle,
  // Next.js adds noindex to 404 responses itself; declaring it here would duplicate the tag.
};

export default function NotFound() {
  const c = errorCopy.notFound;
  return (
    <Section className="overflow-hidden" labelledBy="nf-title">
      <LineGrid className="text-line" />
      <div className="relative grid-page gap-y-12">
        <div className="col-span-4 md:col-span-8 lg:col-span-7">
          <Eyebrow className="mb-5">{c.eyebrow}</Eyebrow>
          <Heading level={1} size="xl" id="nf-title">
            {c.title}
          </Heading>
          <Lead className="mt-6">{c.body}</Lead>
        </div>
        <nav
          aria-label="Suggested pages"
          className="col-span-4 md:col-span-8 lg:col-span-4 lg:col-start-9"
        >
          <ul className="border-t border-line">
            {c.links.map((l) => (
              <li key={l.href} className="border-b border-line">
                <Link
                  href={l.href}
                  className="group flex items-center justify-between py-4 text-lg font-medium"
                >
                  {l.label}
                  <ArrowRight
                    aria-hidden="true"
                    className="size-5 text-accent-ink transition-transform group-hover:translate-x-1"
                    strokeWidth={1.5}
                  />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </Section>
  );
}
