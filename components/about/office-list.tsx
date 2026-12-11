import { MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { PlaceholderText } from "@/components/ui/placeholder";
import { EmptyState, ErrorState } from "@/components/ui/states";
import { aboutPage } from "@/content/pages";
import { listOffices } from "@/lib/wix/cms";
import { cn } from "@/lib/cn";

const copy = aboutPage.offices;

/** Offices from the Wix CMS "OfficeLocations" collection. */
export async function OfficeList({ compact = false }: { compact?: boolean }) {
  const res = await listOffices();
  if (res.status === "error") return <ErrorState title={copy.error} />;
  if (res.data.length === 0) return <EmptyState title={copy.empty} />;

  return (
    <ul className={cn("grid gap-5", compact ? "grid-cols-1" : "sm:grid-cols-2 lg:grid-cols-3")}>
      {res.data.map((o) => (
        <li key={o.id} className="flex flex-col gap-3 rounded-md border border-line p-6">
          <div className="flex flex-wrap items-center gap-3">
            <MapPin aria-hidden="true" className="size-4 text-accent-ink" />
            <h3 className="text-lg font-medium">
              <PlaceholderText text={o.name} />
            </h3>
            {o.isHeadquarters ? <Badge>{copy.hq}</Badge> : null}
          </div>
          <address className="text-muted not-italic">
            {o.addressLines.map((line, i) => (
              <span key={i} className="block">
                <PlaceholderText text={line} />
              </span>
            ))}
            <span className="block">
              <PlaceholderText text={`${o.city}, ${o.country}`} />
            </span>
          </address>
          {o.phone || o.email ? (
            <p className="flex flex-col text-xs">
              {o.phone ? <PlaceholderText text={o.phone} /> : null}
              {o.email ? <PlaceholderText text={o.email} /> : null}
            </p>
          ) : null}
          {o.mapUrl && o.mapUrl.startsWith("https://") ? (
            <a
              href={o.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-medium underline underline-offset-4"
            >
              {copy.directions}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ) : null}
        </li>
      ))}
    </ul>
  );
}
