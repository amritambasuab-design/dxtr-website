import type { FieldErrors } from "./schemas";

/** Hidden anti-spam and tracking fields rendered by every public form. */
export const HONEYPOT_FIELD = "website";
export const STARTED_AT_FIELD = "form_started_at";
export const SOURCE_FIELD = "source_page";

export type FormState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: FieldErrors;
  /** Echo of submitted values (minus consent) so the form can re-populate after errors. */
  values?: Record<string, unknown>;
};

export const initialFormState: FormState = { status: "idle" };
