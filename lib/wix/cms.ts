import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { wixTags } from "./cache-tags";
import { getReadClient } from "./client";
import { wixEnv } from "./env";
import { toImage } from "./media";
import { mockJobs, mockOffices, mockPartners } from "./mocks/cms";
import { readWix } from "./result";
import type { DataResult, JobOpening, OfficeLocation, PartnerLogo, RichContentDoc } from "./types";

/*
 * Wix CMS collections. Field keys must match WIX_SETUP.md exactly.
 * Each collection's read permission must be "Anyone" for the visitor client.
 */

type Item = Record<string, unknown> & { _id?: string };

const str = (v: unknown): string | undefined =>
  typeof v === "string" && v.trim() ? v.trim() : undefined;
const num = (v: unknown, fallback = 0): number =>
  typeof v === "number" && Number.isFinite(v) ? v : fallback;
const isoDate = (v: unknown): string | undefined => {
  if (v instanceof Date) return v.toISOString();
  if (typeof v === "string" && !Number.isNaN(Date.parse(v))) return new Date(v).toISOString();
  if (v && typeof v === "object" && "$date" in v) return isoDate((v as { $date: unknown }).$date);
  return undefined;
};
const lines = (v: unknown): string[] =>
  (typeof v === "string" ? v.split(/\r?\n/) : []).map((s) => s.trim()).filter(Boolean);

async function queryCollection(collection: string): Promise<Item[]> {
  const res = await getReadClient().items.query(collection).limit(100).find();
  return JSON.parse(JSON.stringify(res.items)) as Item[];
}

/* ---------- Jobs ---------- */

function toJob(i: Item): JobOpening | null {
  const title = str(i.title);
  const slug = str(i.slug);
  if (!title || !slug || i.active === false) return null;
  return {
    id: i._id ?? slug,
    slug,
    title,
    jobFunction: str(i.jobFunction) ?? "Other",
    location: str(i.location) ?? "",
    employmentType: str(i.employmentType) ?? "Full-time",
    workMode: str(i.workMode),
    summary: str(i.summary) ?? "",
    description:
      i.description && typeof i.description === "object"
        ? (i.description as RichContentDoc)
        : undefined,
    applyUrl: str(i.applyUrl),
    applyEmail: str(i.applyEmail),
    postedAt: isoDate(i.postedDate),
  };
}

async function fetchJobs(): Promise<JobOpening[]> {
  "use cache";
  cacheLife("wixCms");
  cacheTag(wixTags.cms(wixEnv.collections.jobs));
  const rows = await queryCollection(wixEnv.collections.jobs);
  return rows
    .map(toJob)
    .filter((j): j is JobOpening => j !== null)
    .sort((a, b) => (b.postedAt ?? "").localeCompare(a.postedAt ?? ""));
}

export function listJobs(): Promise<DataResult<JobOpening[]>> {
  return readWix("listJobs", fetchJobs, () => mockJobs);
}

export async function getJobBySlug(slug: string): Promise<DataResult<JobOpening | null>> {
  const res = await listJobs();
  return res.status === "ok"
    ? { ...res, data: res.data.find((j) => j.slug === slug) ?? null }
    : res;
}

/* ---------- Offices ---------- */

function toOffice(i: Item): OfficeLocation | null {
  const name = str(i.name) ?? str(i.title);
  const city = str(i.city);
  if (!name || !city) return null;
  return {
    id: i._id ?? name,
    name,
    city,
    country: str(i.country) ?? "",
    addressLines: lines(i.address),
    phone: str(i.phone),
    email: str(i.email),
    mapUrl: str(i.mapUrl),
    isHeadquarters: i.isHeadquarters === true,
    order: num(i.order, 99),
  };
}

async function fetchOffices(): Promise<OfficeLocation[]> {
  "use cache";
  cacheLife("wixCms");
  cacheTag(wixTags.cms(wixEnv.collections.offices));
  const rows = await queryCollection(wixEnv.collections.offices);
  return rows
    .map(toOffice)
    .filter((o): o is OfficeLocation => o !== null)
    .sort((a, b) => Number(b.isHeadquarters) - Number(a.isHeadquarters) || a.order - b.order);
}

export function listOffices(): Promise<DataResult<OfficeLocation[]>> {
  return readWix("listOffices", fetchOffices, () => mockOffices);
}

/* ---------- Partner and accreditation logos ---------- */

function toPartner(i: Item): PartnerLogo | null {
  const name = str(i.name) ?? str(i.title);
  if (!name || i.active === false) return null;
  return {
    id: i._id ?? name,
    name,
    kind: str(i.kind)?.toLowerCase() === "accreditation" ? "accreditation" : "partner",
    logo: toImage(i.logo, name),
    url: str(i.url),
    order: num(i.order, 99),
  };
}

async function fetchPartners(): Promise<PartnerLogo[]> {
  "use cache";
  cacheLife("wixCms");
  cacheTag(wixTags.cms(wixEnv.collections.partners));
  const rows = await queryCollection(wixEnv.collections.partners);
  return rows
    .map(toPartner)
    .filter((p): p is PartnerLogo => p !== null)
    .sort((a, b) => a.order - b.order);
}

export function listPartners(): Promise<DataResult<PartnerLogo[]>> {
  return readWix("listPartners", fetchPartners, () => mockPartners);
}
