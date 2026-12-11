import "server-only";
import { consent } from "@/content/forms";
import type { EnquiryInput, NewsletterInput } from "@/lib/forms/schemas";
import { describeWixError, getWriteClient } from "./client";
import { isProduction, isWixWriteConfigured, wixEnv } from "./env";
import type { SubmitResult } from "./types";

/*
 * Writes to Wix Forms (and Email Subscriptions for the newsletter).
 * Each Wix form must have fields whose "target" (field key) matches FIELD_KEYS.
 * Per the Wix Contacts docs, a form submission creates or links a CRM contact.
 */

export const FIELD_KEYS = {
  name: "full_name",
  email: "email",
  company: "company",
  country: "country",
  services: "services_of_interest",
  timeline: "timeline",
  message: "message",
  consent: "consent",
  consentText: "consent_text",
  consentVersion: "consent_version",
  source: "source_page",
} as const;

type FormKind = "contact" | "consultation" | "newsletter";

async function createSubmission(
  kind: FormKind,
  values: Record<string, unknown>,
): Promise<SubmitResult> {
  const formId = wixEnv.forms[kind];
  if (!isWixWriteConfigured || !formId) {
    if (isProduction) {
      console.error(
        `[wix] ${kind} form is not configured (WIX_API_KEY, WIX_SITE_ID, WIX_FORM_ID_*)`,
      );
      return { ok: false, reason: "not-configured", message: "Form not configured" };
    }
    // Development without Wix: accept the submission so the UI can be tested end to end.
    console.info(`[wix:mock] ${kind} submission accepted (not sent to Wix)`, Object.keys(values));
    return { ok: true, source: "mock" };
  }

  try {
    await getWriteClient().submissions.createSubmission({ formId, submissions: values });
    return { ok: true, source: "wix" };
  } catch (error) {
    console.error(`[wix] ${kind} submission failed: ${describeWixError(error)}`);
    return { ok: false, reason: "wix-error", message: "Submission failed" };
  }
}

export function submitEnquiry(
  kind: "contact" | "consultation",
  input: EnquiryInput,
  sourcePage: string,
): Promise<SubmitResult> {
  const k = FIELD_KEYS;
  return createSubmission(kind, {
    [k.name]: input.name,
    [k.email]: input.email,
    [k.company]: input.company,
    [k.country]: input.country,
    [k.services]: input.services,
    [k.timeline]: input.timeline,
    [k.message]: input.message,
    [k.consent]: true,
    [k.consentText]: consent.enquiry,
    [k.consentVersion]: consent.version,
    [k.source]: sourcePage,
  });
}

/**
 * Records consent as a form submission (an auditable record with the exact
 * wording), then sets the contact's marketing email status to SUBSCRIBED.
 */
export async function subscribeNewsletter(
  input: NewsletterInput,
  sourcePage: string,
): Promise<SubmitResult> {
  const k = FIELD_KEYS;
  const recorded = await createSubmission("newsletter", {
    [k.email]: input.email,
    [k.consent]: true,
    [k.consentText]: consent.newsletter,
    [k.consentVersion]: consent.version,
    [k.source]: sourcePage,
  });
  if (!recorded.ok || recorded.source === "mock") return recorded;

  try {
    await getWriteClient().emailSubscriptions.upsertEmailSubscription({
      subscription: { email: input.email, subscriptionStatus: "SUBSCRIBED" },
    });
    return { ok: true, source: "wix" };
  } catch (error) {
    // The consent record exists in Wix; flag the failed status update for follow-up.
    console.error(`[wix] newsletter subscription status update failed: ${describeWixError(error)}`);
    return { ok: false, reason: "wix-error", message: "Subscription failed" };
  }
}
