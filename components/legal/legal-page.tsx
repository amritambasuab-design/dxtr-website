import type { ReactNode } from "react";
import { PageHero } from "@/components/layout/page-hero";
import { Section } from "@/components/ui/layout";
import { PlaceholderText } from "@/components/ui/placeholder";
import type { LegalDoc } from "@/content/legal";

/** Shared layout for legal pages: contents list, numbered sections and a review notice. */
export function LegalPage({ doc, children }: { doc: LegalDoc; children?: ReactNode }) {
  return (
    <>
      <PageHero
        crumbs={[{ name: doc.title, path: `/${doc.slug}` }]}
        eyebrow="Legal"
        title={doc.title}
        lead={
          <span className="text-base">
            Last updated: <PlaceholderText text={doc.updated} />
          </span>
        }
      />
      <Section spacing="none" className="pb-section">
        <div className="grid-page gap-y-10">
          <nav
            aria-label="On this page"
            className="col-span-4 md:col-span-8 lg:sticky lg:top-28 lg:col-span-3 lg:self-start"
          >
            <p className="eyebrow text-muted">On this page</p>
            <ol className="mt-4 flex flex-col gap-2 text-xs">
              {doc.sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="text-muted hover:text-fg hover:underline">
                    {s.heading}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="col-span-4 flex max-w-prose flex-col gap-10 md:col-span-8 lg:col-span-8 lg:col-start-5">
            <p className="rounded-md border border-dashed border-line-strong p-4 text-xs">
              <PlaceholderText text={doc.reviewNote} />
            </p>
            {doc.intro.map((p) => (
              <p key={p} className="text-lg">
                <PlaceholderText text={p} />
              </p>
            ))}
            {doc.sections.map((s, i) => (
              <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`} className="scroll-mt-28">
                <h2 id={`${s.id}-h`} className="font-display text-3xl">
                  <span className="text-sm mr-3 font-mono text-muted">{i + 1}.</span>
                  {s.heading}
                </h2>
                {s.body?.map((p) => (
                  <p key={p} className="mt-4">
                    <PlaceholderText text={p} />
                  </p>
                ))}
                {s.list ? (
                  <ul className="mt-4 flex list-disc flex-col gap-2 pl-5 marker:text-accent-ink">
                    {s.list.map((item) => (
                      <li key={item}>
                        <PlaceholderText text={item} />
                      </li>
                    ))}
                  </ul>
                ) : null}
                {s.table ? (
                  <div
                    className="mt-4 overflow-x-auto"
                    role="region"
                    aria-label={s.heading}
                    tabIndex={0}
                  >
                    <table className="text-sm w-full min-w-[34rem] text-left">
                      <thead>
                        <tr className="border-b border-line-strong">
                          {s.table.head.map((h) => (
                            <th key={h} scope="col" className="py-2 pr-4 font-medium">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {s.table.rows.map((r) => (
                          <tr key={r[0]} className="border-b border-line align-top">
                            {r.map((c, j) =>
                              j === 0 ? (
                                <th
                                  key={j}
                                  scope="row"
                                  className="py-2 pr-4 font-mono text-xs font-normal"
                                >
                                  {c}
                                </th>
                              ) : (
                                <td key={j} className="py-2 pr-4">
                                  {c}
                                </td>
                              ),
                            )}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : null}
              </section>
            ))}
            {children}
          </div>
        </div>
      </Section>
    </>
  );
}
