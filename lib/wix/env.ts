import "server-only";

/** Server-only Wix configuration. Nothing here may reach a client bundle. */
export const wixEnv = {
  clientId: process.env.WIX_CLIENT_ID?.trim() || undefined,
  siteId: process.env.WIX_SITE_ID?.trim() || undefined,
  apiKey: process.env.WIX_API_KEY?.trim() || undefined,
  forms: {
    contact: process.env.WIX_FORM_ID_CONTACT?.trim() || undefined,
    consultation: process.env.WIX_FORM_ID_CONSULTATION?.trim() || undefined,
    newsletter: process.env.WIX_FORM_ID_NEWSLETTER?.trim() || undefined,
  },
  /** CMS collection IDs. Override only if the client names them differently in Wix. */
  collections: {
    jobs: process.env.WIX_COLLECTION_JOBS?.trim() || "JobOpenings",
    offices: process.env.WIX_COLLECTION_OFFICES?.trim() || "OfficeLocations",
    partners: process.env.WIX_COLLECTION_PARTNERS?.trim() || "PartnerLogos",
  },
} as const;

/** Reads (blog, CMS) are live when a headless OAuth client ID is set. */
export const isWixReadConfigured = Boolean(wixEnv.clientId);

/** Writes (forms, newsletter) need the server-side API key and site ID. */
export const isWixWriteConfigured = Boolean(wixEnv.apiKey && wixEnv.siteId);

export const isProduction = process.env.NODE_ENV === "production";
