import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CookieSettingsButton } from "@/components/consent/consent-manager";
import { NewsletterForm } from "@/components/forms/newsletter-form";
import { Placeholder, isPlaceholder } from "@/components/ui/placeholder";
import { LineGrid } from "@/components/ui/patterns";
import { footer, primaryCta } from "@/content/navigation";
import { site } from "@/content/site";
import { serviceGroups, serviceOrder, services } from "@/content/services";
import { buttonClasses } from "@/components/ui/button";
import { Logo } from "./logo";

const linkClass =
  "text-muted transition-colors hover:text-fg hover:underline hover:decoration-accent-ink hover:underline-offset-4";

function Value({ value }: { value: string }) {
  return isPlaceholder(value) ? <Placeholder>{value}</Placeholder> : <>{value}</>;
}

export function SiteFooter() {
  return (
    <footer data-tone="dark" className="relative isolate overflow-hidden">
      <LineGrid className="text-white/[0.05]" size={64} />
      <div className="relative container-page pt-section-sm pb-10">
        <div className="grid-page gap-y-12">
          <div className="col-span-4 md:col-span-8 lg:col-span-4">
            <Logo />
            <p className="mt-6 max-w-sm text-muted">{footer.blurb}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={primaryCta.href} className={buttonClasses("primary")}>
                {primaryCta.label}
              </Link>
              <Link href="/contact" className={buttonClasses("secondary")}>
                Contact us
              </Link>
            </div>
            <dl className="mt-10 grid gap-3 text-xs">
              <div className="flex gap-3">
                <dt className="w-14 text-muted">Email</dt>
                <dd>
                  <Value value={footer.contact.email} />
                </dd>
              </div>
              <div className="flex gap-3">
                <dt className="w-14 text-muted">Phone</dt>
                <dd>
                  <Value value={footer.contact.phone} />
                </dd>
              </div>
            </dl>
          </div>

          <nav
            aria-label="Services"
            className="col-span-4 md:col-span-4 lg:col-span-3 lg:col-start-6"
          >
            <h2 className="eyebrow text-accent-ink">Services</h2>
            <ul className="mt-5 flex flex-col gap-2.5 text-xs">
              {serviceOrder.flatMap((g) =>
                services
                  .filter((s) => s.group === g)
                  .map((s) => (
                    <li key={s.slug}>
                      <Link
                        href={`/services/${s.slug}`}
                        className={linkClass}
                        title={`${serviceGroups[g].label}: ${s.name}`}
                      >
                        {s.name}
                      </Link>
                    </li>
                  )),
              )}
            </ul>
          </nav>

          {footer.columns.map((col) => (
            <nav
              key={col.title}
              aria-label={col.title}
              className="col-span-2 md:col-span-2 lg:col-span-2 lg:pl-4"
            >
              <h2 className="eyebrow text-accent-ink">{col.title}</h2>
              <ul className="mt-5 flex flex-col gap-2.5 text-xs">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className={linkClass}>
                      {l.label}
                    </Link>
                  </li>
                ))}
                {col.title === "Legal" ? (
                  <li>
                    <CookieSettingsButton
                      label={footer.cookieSettings}
                      className={`${linkClass} cursor-pointer text-left`}
                    />
                  </li>
                ) : null}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-16 grid-page gap-y-8 border-t border-line pt-10">
          <div className="col-span-4 md:col-span-8 lg:col-span-5">
            <h2 className="text-xl font-medium">{footer.newsletter.title}</h2>
            <p className="mt-2 text-xs text-muted">{footer.newsletter.body}</p>
          </div>
          <NewsletterForm
            emailLabel={footer.newsletter.emailLabel}
            submitLabel={footer.newsletter.submit}
            className="col-span-4 md:col-span-8 lg:col-span-6 lg:col-start-7"
          />
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-line pt-6 text-2xs text-muted md:flex-row md:items-center md:justify-between">
          <p>
            &copy; <CopyrightYear /> {site.name}. {footer.rights} <Value value={footer.legalLine} />
          </p>
          <ul className="flex gap-4">
            {footer.social.map((s) => (
              <li key={s.label}>
                {isPlaceholder(s.href) ? (
                  <span className="inline-flex items-center gap-1">
                    {s.label} <Placeholder>{s.href}</Placeholder>
                  </span>
                ) : (
                  <a
                    href={s.href}
                    className={`${linkClass} inline-flex items-center gap-1`}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    {s.label}
                    <ArrowUpRight aria-hidden="true" className="size-3" />
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

/** Cached per build so the footer stays static under Cache Components. */
async function CopyrightYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}
