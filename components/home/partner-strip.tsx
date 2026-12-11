import Image from "next/image";
import { Skeleton } from "@/components/ui/states";
import { listPartners } from "@/lib/wix/cms";

/** Partner and accreditation logos from the Wix CMS. Renders nothing on error. */
export async function PartnerStrip({ label, empty }: { label: string; empty: string }) {
  const res = await listPartners();
  if (res.status === "error") return null;

  return (
    <div className="flex flex-col gap-6 md:flex-row md:items-center md:gap-12">
      <p className="shrink-0 eyebrow text-muted md:max-w-40">{label}</p>
      {res.data.length === 0 ? (
        <p className="text-xs text-muted">{empty}</p>
      ) : (
        <ul className="grid flex-1 grid-cols-2 items-center gap-x-10 gap-y-6 sm:grid-cols-3 lg:grid-cols-6">
          {res.data.map((p) => {
            const img = p.logo ? (
              <Image
                src={p.logo.src}
                alt={p.name}
                width={p.logo.width}
                height={p.logo.height}
                sizes="160px"
                className="h-10 w-auto object-contain opacity-80 grayscale transition hover:opacity-100 hover:grayscale-0"
              />
            ) : (
              <span className="flex h-12 items-center justify-center rounded-sm border border-dashed border-line-strong px-2 text-center font-mono text-2xs text-muted">
                {p.name}
              </span>
            );
            return (
              <li key={p.id} className="flex justify-center">
                {p.url ? (
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className="block">
                    {img}
                  </a>
                ) : (
                  img
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export function PartnerStripSkeleton() {
  return (
    <div role="status" className="grid grid-cols-3 gap-6 lg:grid-cols-6">
      <span className="sr-only">Loading</span>
      {Array.from({ length: 6 }, (_, i) => (
        <Skeleton key={i} className="h-12" />
      ))}
    </div>
  );
}
