"use server";

import { headers } from "next/headers";
import { formMessages as m } from "@/content/forms";
import { notifyEnquiry } from "@/lib/notify";
import { formRateLimiter } from "@/lib/security/rate-limit";
import { submitEnquiry, subscribeNewsletter } from "@/lib/wix/forms";
import { HONEYPOT_FIELD, SOURCE_FIELD, STARTED_AT_FIELD, type FormState } from "./fields";
import { enquirySchema, fieldErrors, formDataToObject, newsletterSchema } from "./schemas";

/*
 * Server Actions for every public form. Order of checks:
 *   1. honeypot and minimum fill time (silent success for bots)
 *   2. rate limit per client IP
 *   3. Zod validation (field errors returned for inline display)
 *   4. Wix submission, then notification
 */

const MIN_FILL_MS = 2500;

function isBot(fd: FormData): boolean {
  const honeypot = fd.get(HONEYPOT_FIELD);
  if (typeof honeypot === "string" && honeypot.trim() !== "") return true;
  const started = Number(fd.get(STARTED_AT_FIELD));
  return Number.isFinite(started) && started > 0 && Date.now() - started < MIN_FILL_MS;
}

function sourcePage(fd: FormData): string {
  const v = fd.get(SOURCE_FIELD);
  return typeof v === "string" && v.startsWith("/") && v.length < 200 ? v : "/";
}

async function clientKey(): Promise<string> {
  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
  return `form:${ip}`;
}

async function rateLimited(): Promise<boolean> {
  const { ok } = await formRateLimiter.check(await clientKey());
  return !ok;
}

async function handleEnquiry(kind: "contact" | "consultation", fd: FormData): Promise<FormState> {
  if (isBot(fd)) return { status: "success" };
  if (await rateLimited()) return { status: "error", message: m.rateLimited };

  const raw = formDataToObject(fd, ["services"]);
  const parsed = enquirySchema.safeParse(raw);
  const { consent: _c, ...values } = raw;
  if (!parsed.success) {
    return { status: "error", fieldErrors: fieldErrors(parsed.error), values };
  }

  const page = sourcePage(fd);
  const result = await submitEnquiry(kind, parsed.data, page);
  if (!result.ok) return { status: "error", message: m.errorBody, values };

  await notifyEnquiry({ kind, ...parsed.data, sourcePage: page });
  return { status: "success" };
}

// "use server" files may only export async functions.
export async function submitContactForm(_prev: FormState, fd: FormData): Promise<FormState> {
  return handleEnquiry("contact", fd);
}

export async function submitConsultationForm(_prev: FormState, fd: FormData): Promise<FormState> {
  return handleEnquiry("consultation", fd);
}

export async function submitNewsletterForm(_prev: FormState, fd: FormData): Promise<FormState> {
  if (isBot(fd)) return { status: "success" };
  if (await rateLimited()) return { status: "error", message: m.rateLimited };

  const parsed = newsletterSchema.safeParse(formDataToObject(fd));
  if (!parsed.success) {
    return {
      status: "error",
      fieldErrors: fieldErrors(parsed.error),
      values: { email: fd.get("email") },
    };
  }

  const page = sourcePage(fd);
  const result = await subscribeNewsletter(parsed.data, page);
  if (!result.ok) return { status: "error", message: m.newsletterError };

  await notifyEnquiry({ kind: "newsletter", email: parsed.data.email, sourcePage: page });
  return { status: "success" };
}
