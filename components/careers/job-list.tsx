import Form from "next/form";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PlaceholderText } from "@/components/ui/placeholder";
import { EmptyState, ErrorState } from "@/components/ui/states";
import { careersPage as copy } from "@/content/pages";
import { listJobs } from "@/lib/wix/cms";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;
const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";

const select =
  "h-11 w-full appearance-none rounded-sm border border-line-strong bg-raised px-3 text-sm focus:border-accent-ink focus:outline-none";

/** Open roles from the Wix CMS "JobOpenings" collection, filtered by ?function= and ?location=. */
export async function JobList({ searchParams }: { searchParams: SearchParams }) {
  const [sp, res] = await Promise.all([searchParams, listJobs()]);
  if (res.status === "error")
    return <ErrorState title={copy.error.title}>{copy.error.body}</ErrorState>;

  const jobs = res.data;
  if (jobs.length === 0) {
    return (
      <EmptyState title={copy.noJobs.title}>
        <PlaceholderText text={copy.noJobs.body} />
      </EmptyState>
    );
  }

  const fn = first(sp.function);
  const loc = first(sp.location);
  const functions = [...new Set(jobs.map((j) => j.jobFunction))].sort();
  const locations = [...new Set(jobs.map((j) => j.location))].sort();
  const shown = jobs.filter((j) => (!fn || j.jobFunction === fn) && (!loc || j.location === loc));

  return (
    <div className="flex flex-col gap-8">
      <Form
        action="/careers"
        aria-label={copy.filters.label}
        className="flex flex-col gap-4 border-y border-line py-6 sm:flex-row sm:items-end"
      >
        <label className="flex flex-1 flex-col gap-2 text-xs font-medium">
          {copy.filters.function}
          <select name="function" defaultValue={fn} className={select}>
            <option value="">{copy.filters.any}</option>
            {functions.map((f) => (
              <option key={f} value={f}>
                {f}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-1 flex-col gap-2 text-xs font-medium">
          {copy.filters.location}
          <select name="location" defaultValue={loc} className={select}>
            <option value="">{copy.filters.any}</option>
            {locations.map((l) => (
              <option key={l} value={l}>
                {l}
              </option>
            ))}
          </select>
        </label>
        <div className="flex gap-3">
          <Button type="submit" variant="secondary" className="h-11">
            {copy.filters.apply}
          </Button>
          {fn || loc ? (
            <Button href="/careers" variant="link" icon="none" className="h-11">
              {copy.filters.reset}
            </Button>
          ) : null}
        </div>
      </Form>

      <p role="status" className="text-muted">
        {copy.results(shown.length)}
      </p>

      {shown.length === 0 ? (
        <EmptyState title={copy.empty.title}>
          <PlaceholderText text={copy.empty.body} />
        </EmptyState>
      ) : (
        <ul className="flex flex-col">
          {shown.map((j) => (
            <li key={j.id} className="group relative border-b border-line py-6 first:border-t">
              <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div>
                  <h3 className="text-xl font-medium">
                    <Link href={`/careers/${j.slug}`} className="after:absolute after:inset-0">
                      <PlaceholderText text={j.title} />
                    </Link>
                  </h3>
                  <p className="mt-1 text-xs text-muted">
                    <PlaceholderText
                      text={[j.jobFunction, j.location, j.employmentType, j.workMode]
                        .filter(Boolean)
                        .join(" · ")}
                    />
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium">
                  {copy.viewRole}
                  <ArrowRight
                    aria-hidden="true"
                    className="size-4 transition-transform group-hover:translate-x-0.5"
                  />
                </span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
