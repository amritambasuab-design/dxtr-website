"use client";

import Link from "next/link";
import { useActionState, useEffect, useId, useRef } from "react";
import { Button } from "@/components/ui/button";
import {
  Checkbox,
  ChoiceChip,
  Field,
  FieldError,
  FormMessage,
  Input,
  Select,
  Textarea,
} from "@/components/ui/form";
import { PlaceholderText } from "@/components/ui/placeholder";
import {
  consent,
  countryOptions,
  formMessages,
  serviceOptions,
  timelineOptions,
} from "@/content/forms";
import { enquiryFormCopy as copy } from "@/content/pages";
import { submitConsultationForm, submitContactForm } from "@/lib/forms/actions";
import { initialFormState } from "@/lib/forms/fields";
import { FormGuard } from "./form-guard";

type Props = {
  kind: "contact" | "consultation";
  submitLabel: string;
  sendingLabel: string;
  /** Form option values to pre-select, e.g. from ?services= on the consultation page. */
  defaultServices?: string[];
};

/**
 * Contact and consultation form. Server Actions validate with the same Zod schema,
 * store the submission (with consent wording and version) in Wix and notify the team.
 */
export function EnquiryForm({ kind, submitLabel, sendingLabel, defaultServices = [] }: Props) {
  const [state, action, pending] = useActionState(
    kind === "contact" ? submitContactForm : submitConsultationForm,
    initialFormState,
  );
  const id = useId();
  const errors = state.fieldErrors ?? {};
  const v = state.values ?? {};
  const str = (k: string) => (typeof v[k] === "string" ? (v[k] as string) : "");
  const chosen = Array.isArray(v.services) ? (v.services as string[]) : defaultServices;
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  // Move focus to the first invalid field, or to the success message.
  useEffect(() => {
    if (state.status === "success") successRef.current?.focus();
    if (state.status === "error" && state.fieldErrors) {
      formRef.current?.querySelector<HTMLElement>("[aria-invalid=true]")?.focus();
    }
  }, [state]);

  if (state.status === "success") {
    return (
      <div ref={successRef} tabIndex={-1} className="focus:outline-none">
        <FormMessage kind="success" title={formMessages.successTitle}>
          <PlaceholderText text={formMessages.successBody} />
        </FormMessage>
      </div>
    );
  }

  const err = (name: string) => ({
    "aria-invalid": errors[name] ? true : undefined,
  });

  return (
    <form ref={formRef} action={action} noValidate className="relative flex flex-col gap-6">
      <FormGuard />
      <p className="text-xs text-muted">{copy.required}</p>

      {state.status === "error" && state.message ? (
        <FormMessage kind="error" title={formMessages.errorTitle}>
          <PlaceholderText text={state.message} />
        </FormMessage>
      ) : null}

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id={`${id}-name`} label={copy.name} required error={errors.name}>
          {(d) => (
            <Input
              id={`${id}-name`}
              name="name"
              autoComplete="name"
              required
              defaultValue={str("name")}
              aria-describedby={d}
              {...err("name")}
            />
          )}
        </Field>
        <Field id={`${id}-email`} label={copy.email} required error={errors.email}>
          {(d) => (
            <Input
              id={`${id}-email`}
              name="email"
              type="email"
              autoComplete="email"
              required
              defaultValue={str("email")}
              aria-describedby={d}
              {...err("email")}
            />
          )}
        </Field>
        <Field id={`${id}-company`} label={copy.company} required error={errors.company}>
          {(d) => (
            <Input
              id={`${id}-company`}
              name="company"
              autoComplete="organization"
              required
              defaultValue={str("company")}
              aria-describedby={d}
              {...err("company")}
            />
          )}
        </Field>
        <Field id={`${id}-country`} label={copy.country} required error={errors.country}>
          {(d) => (
            <Select
              id={`${id}-country`}
              name="country"
              required
              defaultValue={str("country")}
              aria-describedby={d}
              {...err("country")}
            >
              <option value="" disabled>
                {copy.countryPlaceholder}
              </option>
              {countryOptions.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </Select>
          )}
        </Field>
      </div>

      <fieldset
        className="flex flex-col gap-3"
        aria-describedby={[`${id}-services-hint`, errors.services ? `${id}-services-error` : ""]
          .filter(Boolean)
          .join(" ")}
      >
        <legend className="font-medium">{copy.services}</legend>
        <p id={`${id}-services-hint`} className="-mt-1 text-xs text-muted">
          {copy.servicesHint}
        </p>
        <div className="flex flex-wrap gap-2">
          {serviceOptions.map((o) => (
            <ChoiceChip
              key={o.value}
              id={`${id}-svc-${o.value}`}
              name="services"
              value={o.value}
              label={o.label}
              defaultChecked={chosen.includes(o.value)}
              {...err("services")}
            />
          ))}
        </div>
        <FieldError id={`${id}-services-error`} message={errors.services} />
      </fieldset>

      <Field
        id={`${id}-timeline`}
        label={copy.timeline}
        required
        error={errors.timeline}
        className="sm:max-w-sm"
      >
        {(d) => (
          <Select
            id={`${id}-timeline`}
            name="timeline"
            required
            defaultValue={str("timeline")}
            aria-describedby={d}
            {...err("timeline")}
          >
            <option value="" disabled>
              {copy.timelinePlaceholder}
            </option>
            {timelineOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </Select>
        )}
      </Field>

      <Field
        id={`${id}-message`}
        label={copy.message}
        hint={copy.messageHint}
        optionalLabel={copy.optional}
        error={errors.message}
      >
        {(d) => (
          <Textarea
            id={`${id}-message`}
            name="message"
            maxLength={3000}
            defaultValue={str("message")}
            aria-describedby={d}
            {...err("message")}
          />
        )}
      </Field>

      <div className="flex flex-col gap-2">
        <Checkbox
          id={`${id}-consent`}
          name="consent"
          required
          aria-describedby={errors.consent ? `${id}-consent-error` : undefined}
          {...err("consent")}
          label={
            <span className="text-xs text-muted">
              {consent.enquiry}{" "}
              <Link href="/privacy" className="text-fg underline underline-offset-4">
                {copy.privacy}
              </Link>
            </span>
          }
        />
        <FieldError id={`${id}-consent-error`} message={errors.consent} />
      </div>

      <div>
        <Button type="submit" size="lg" disabled={pending} aria-disabled={pending}>
          {pending ? sendingLabel : submitLabel}
        </Button>
      </div>
    </form>
  );
}
