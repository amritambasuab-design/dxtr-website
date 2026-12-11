"use client";

import Link from "next/link";
import { useActionState, useId } from "react";
import { Button } from "@/components/ui/button";
import { Checkbox, FieldError, FormMessage, Input } from "@/components/ui/form";
import { consent, formMessages } from "@/content/forms";
import { submitNewsletterForm } from "@/lib/forms/actions";
import { initialFormState } from "@/lib/forms/fields";
import { cn } from "@/lib/cn";
import { FormGuard } from "./form-guard";

type Props = {
  emailLabel: string;
  submitLabel: string;
  className?: string;
};

/** Newsletter sign-up. Consent wording and version are stored with the submission in Wix. */
export function NewsletterForm({ emailLabel, submitLabel, className }: Props) {
  const [state, action, pending] = useActionState(submitNewsletterForm, initialFormState);
  const id = useId();
  const errors = state.fieldErrors ?? {};

  if (state.status === "success") {
    return (
      <div className={className}>
        <FormMessage kind="success" title={formMessages.newsletterSuccess} />
      </div>
    );
  }

  return (
    <form action={action} noValidate className={cn("relative flex flex-col gap-4", className)}>
      <FormGuard />
      <div className="flex flex-col gap-2">
        <label htmlFor={`${id}-email`} className="text-xs font-medium">
          {emailLabel}
        </label>
        <div className="flex flex-col gap-2 sm:flex-row">
          <Input
            id={`${id}-email`}
            name="email"
            type="email"
            autoComplete="email"
            required
            defaultValue={typeof state.values?.email === "string" ? state.values.email : ""}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? `${id}-email-error` : undefined}
          />
          <Button type="submit" variant="secondary" disabled={pending} className="h-12 shrink-0">
            {submitLabel}
          </Button>
        </div>
        <FieldError id={`${id}-email-error`} message={errors.email} />
      </div>
      <div className="flex flex-col gap-2">
        <Checkbox
          id={`${id}-consent`}
          name="consent"
          required
          aria-invalid={errors.consent ? true : undefined}
          aria-describedby={errors.consent ? `${id}-consent-error` : undefined}
          label={
            <span className="text-xs text-muted">
              {consent.newsletter}{" "}
              <Link href="/privacy" className="text-fg underline underline-offset-4">
                Privacy notice
              </Link>
            </span>
          }
        />
        <FieldError id={`${id}-consent-error`} message={errors.consent} />
      </div>
      {state.status === "error" && state.message ? (
        <FormMessage kind="error" title={state.message} />
      ) : null}
    </form>
  );
}
