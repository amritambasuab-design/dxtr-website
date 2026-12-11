import type { JobOpening, OfficeLocation, PartnerLogo } from "../types";

/*
 * DEMO CMS DATA FOR LOCAL DEVELOPMENT ONLY (used when WIX_CLIENT_ID is not set).
 * Every value is a labelled placeholder. No real roles, offices or partners.
 */

export const mockJobs: JobOpening[] = [
  {
    id: "demo-job-1",
    slug: "demo-senior-consultant-market-entry",
    title: "[DEMO ROLE] Senior Consultant, Market Entry",
    jobFunction: "Consulting",
    location: "[CITY]",
    employmentType: "Full-time",
    workMode: "Hybrid",
    summary: "Placeholder summary for layout testing. Real openings come from the Wix CMS.",
    postedAt: "2026-12-01T00:00:00.000Z",
    applyEmail: "[CAREERS EMAIL]",
  },
  {
    id: "demo-job-2",
    slug: "demo-talent-partner",
    title: "[DEMO ROLE] Talent Partner",
    jobFunction: "Talent and hiring",
    location: "[CITY]",
    employmentType: "Full-time",
    workMode: "On-site",
    summary: "Placeholder summary for layout testing.",
    postedAt: "2026-11-20T00:00:00.000Z",
    applyEmail: "[CAREERS EMAIL]",
  },
  {
    id: "demo-job-3",
    slug: "demo-compliance-associate",
    title: "[DEMO ROLE] Compliance Associate",
    jobFunction: "Compliance",
    location: "[CITY 2]",
    employmentType: "Full-time",
    summary: "Placeholder summary for layout testing.",
    postedAt: "2026-11-10T00:00:00.000Z",
    applyEmail: "[CAREERS EMAIL]",
  },
];

export const mockOffices: OfficeLocation[] = [
  {
    id: "demo-office-1",
    name: "[OFFICE NAME]",
    city: "[CITY]",
    country: "India",
    addressLines: ["[ADDRESS LINE 1]", "[ADDRESS LINE 2]", "[CITY, POSTCODE]"],
    phone: "[PHONE]",
    email: "[CONTACT EMAIL]",
    isHeadquarters: true,
    order: 1,
  },
  {
    id: "demo-office-2",
    name: "[OFFICE NAME 2]",
    city: "[CITY 2]",
    country: "[COUNTRY]",
    addressLines: ["[ADDRESS LINE 1]", "[CITY, POSTCODE]"],
    isHeadquarters: false,
    order: 2,
  },
];

export const mockPartners: PartnerLogo[] = Array.from({ length: 6 }, (_, i) => ({
  id: `demo-partner-${i + 1}`,
  name: i < 4 ? `[PARTNER LOGO ${i + 1}]` : `[ACCREDITATION ${i - 3}]`,
  kind: i < 4 ? ("partner" as const) : ("accreditation" as const),
  order: i + 1,
}));
