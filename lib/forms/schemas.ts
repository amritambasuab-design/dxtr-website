import { z } from "zod";
import {
  countryOptions,
  formMessages as m,
  serviceOptions,
  timelineOptions,
} from "@/content/forms";

/*
 * Zod schemas shared by Server Actions (authoritative) and client forms
 * (inline validation). Never trust the client copy alone.
 */

const values = <T extends readonly { value: string }[]>(opts: T) =>
  opts.map((o) => o.value) as [T[number]["value"], ...T[number]["value"][]];

const checked = (message: string) =>
  z.preprocess(
    (v) => v === "on" || v === "true" || v === true,
    z.literal(true, { error: message }),
  );

export const enquirySchema = z.object({
  name: z.string({ error: m.name }).trim().min(2, m.name).max(120, m.name),
  email: z.email({ error: m.email }).trim().max(200, m.email),
  company: z.string({ error: m.company }).trim().min(1, m.company).max(160, m.company),
  country: z.enum(countryOptions, { error: m.country }),
  services: z.array(z.enum(values(serviceOptions))).min(1, m.services),
  timeline: z.enum(values(timelineOptions), { error: m.timeline }),
  message: z.string().trim().max(3000, m.messageMax).optional().default(""),
  consent: checked(m.consent),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;

export const newsletterSchema = z.object({
  email: z.email({ error: m.email }).trim().max(200, m.email),
  consent: checked(m.newsletterConsent),
});

export type NewsletterInput = z.infer<typeof newsletterSchema>;

/** Reads FormData into a plain object, collecting repeated keys (multi-selects) into arrays. */
export function formDataToObject(fd: FormData, arrayKeys: string[] = []): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const key of new Set(fd.keys())) {
    const all = fd.getAll(key).filter((v): v is string => typeof v === "string");
    out[key] = arrayKeys.includes(key) ? all : all[0];
  }
  for (const key of arrayKeys) out[key] ??= [];
  return out;
}

/** Field name to first error message, for inline display. */
export type FieldErrors = Partial<Record<string, string>>;

export function fieldErrors(error: z.ZodError): FieldErrors {
  const out: FieldErrors = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    out[key] ??= issue.message;
  }
  return out;
}
