import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { AlertCircle, Check, ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";

/*
 * Presentational form controls. Validation lives in Zod schemas and Server
 * Actions; these components only wire labels, hints and errors accessibly.
 */

const control =
  "w-full rounded-sm border border-line-strong bg-raised px-4 text-base text-fg placeholder:text-muted/70 transition-[border-color,box-shadow] duration-200 hover:border-fg/50 focus:border-accent-ink focus:shadow-[0_0_0_3px_color-mix(in_oklab,var(--accent)_25%,transparent)] focus:outline-none aria-[invalid=true]:border-error";

type FieldProps = {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
  optionalLabel?: string;
  className?: string;
  children: (describedBy: string | undefined) => ReactNode;
};

/** Label, control, hint and error, joined by aria-describedby. */
export function Field({
  id,
  label,
  hint,
  error,
  required,
  optionalLabel = "Optional",
  className,
  children,
}: FieldProps) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label htmlFor={id} className="flex items-baseline justify-between gap-4 font-medium">
        <span>{label}</span>
        {!required ? <span className="text-xs font-normal text-muted">{optionalLabel}</span> : null}
      </label>
      {hint ? (
        <p id={hintId} className="-mt-1 text-xs text-muted">
          {hint}
        </p>
      ) : null}
      {children(describedBy)}
      <FieldError id={errorId} message={error} />
    </div>
  );
}

export function FieldError({ id, message }: { id?: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="flex items-center gap-1.5 text-xs text-error">
      <AlertCircle aria-hidden="true" className="size-3.5 shrink-0" strokeWidth={2} />
      {message}
    </p>
  );
}

export function Input({ className, ...props }: ComponentPropsWithoutRef<"input">) {
  return <input className={cn(control, "h-12", className)} {...props} />;
}

export function Textarea({ className, ...props }: ComponentPropsWithoutRef<"textarea">) {
  return <textarea className={cn(control, "min-h-36 py-3", className)} {...props} />;
}

export function Select({ className, children, ...props }: ComponentPropsWithoutRef<"select">) {
  return (
    <div className="relative">
      <select className={cn(control, "h-12 appearance-none pr-10", className)} {...props}>
        {children}
      </select>
      <ChevronDown
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-muted"
      />
    </div>
  );
}

type CheckboxProps = Omit<ComponentPropsWithoutRef<"input">, "type"> & {
  label: ReactNode;
};

/** Checkbox with a large hit area; the native input stays focusable and announced. */
export function Checkbox({ label, className, id, ...props }: CheckboxProps) {
  return (
    <label htmlFor={id} className={cn("group flex cursor-pointer items-start gap-3", className)}>
      <span className="relative mt-0.5 grid size-5 shrink-0 place-items-center">
        <input
          id={id}
          type="checkbox"
          className="peer absolute inset-0 size-full cursor-pointer appearance-none rounded-xs border border-line-strong bg-raised transition-colors checked:border-accent checked:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink aria-[invalid=true]:border-error"
          {...props}
        />
        <Check
          aria-hidden="true"
          strokeWidth={3}
          className="pointer-events-none relative size-3.5 text-on-accent opacity-0 peer-checked:opacity-100"
        />
      </span>
      <span className="text-base">{label}</span>
    </label>
  );
}

/** Toggleable chip for multi-select groups (e.g. services of interest). */
export function ChoiceChip({ label, className, id, ...props }: CheckboxProps) {
  return (
    <label htmlFor={id} className={cn("cursor-pointer", className)}>
      <input id={id} type="checkbox" className="peer sr-only" {...props} />
      <span className="inline-flex h-10 items-center rounded-full border border-line-strong px-4 text-xs font-medium transition-colors peer-checked:border-accent peer-checked:bg-accent peer-checked:text-on-accent peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent-ink hover:border-fg">
        {label}
      </span>
    </label>
  );
}

/** Status message after submit. role=status for success, role=alert for errors. */
export function FormMessage({
  kind,
  title,
  children,
}: {
  kind: "success" | "error";
  title: string;
  children?: ReactNode;
}) {
  return (
    <div
      role={kind === "error" ? "alert" : "status"}
      className={cn(
        "rounded-md border px-5 py-4",
        kind === "success" ? "border-success/40 text-fg" : "border-error/40 text-fg",
      )}
    >
      <p className={cn("font-medium", kind === "success" ? "text-success" : "text-error")}>
        {title}
      </p>
      {children ? <div className="mt-1 text-muted">{children}</div> : null}
    </div>
  );
}
