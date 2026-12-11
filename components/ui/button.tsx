import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "link";
export type ButtonSize = "md" | "lg";

const base =
  "group inline-flex items-center justify-center gap-2 font-medium whitespace-nowrap transition-[background-color,border-color,color,transform,box-shadow] duration-300 ease-out-expo disabled:pointer-events-none disabled:opacity-50";

const variants: Record<ButtonVariant, string> = {
  primary:
    "rounded-full bg-accent text-on-accent shadow-sm hover:bg-accent-hover hover:shadow-md active:translate-y-px",
  secondary:
    "rounded-full border border-line-strong text-fg hover:border-fg hover:bg-fg/[0.04] active:translate-y-px",
  ghost: "rounded-full text-fg hover:bg-fg/[0.06] active:translate-y-px",
  link: "text-fg underline decoration-accent-ink decoration-1 underline-offset-[6px] hover:decoration-2",
};

const sizes: Record<ButtonSize, string> = {
  md: "h-11 px-5 text-base",
  lg: "h-13 px-7 text-base",
};

type CommonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Trailing arrow that shifts on hover. "external" uses a diagonal arrow. */
  icon?: "arrow" | "external" | "none";
  className?: string;
  children: ReactNode;
};

type LinkButtonProps = CommonProps & { href: string } & Omit<
    ComponentPropsWithoutRef<typeof Link>,
    "href" | "className" | "children"
  >;
type NativeButtonProps = CommonProps & { href?: undefined } & Omit<
    ComponentPropsWithoutRef<"button">,
    "className" | "children"
  >;

export function buttonClasses(
  variant: ButtonVariant = "primary",
  size: ButtonSize = "md",
  className?: string,
) {
  return cn(base, variants[variant], variant !== "link" && sizes[size], className);
}

function Icon({ kind }: { kind: CommonProps["icon"] }) {
  if (kind === "none") return null;
  const Svg = kind === "external" ? ArrowUpRight : ArrowRight;
  return (
    <Svg
      aria-hidden="true"
      className="size-4 shrink-0 transition-transform duration-300 ease-out-expo group-hover:translate-x-0.5"
      strokeWidth={1.75}
    />
  );
}

/** One component for every call to action. Renders a Link when given href. */
export function Button(props: LinkButtonProps | NativeButtonProps) {
  if (props.href !== undefined) {
    const { href, variant = "primary", size = "md", icon, className, children, ...rest } = props;
    const external = /^https?:\/\//.test(href);
    const iconKind = icon ?? defaultIcon(variant);
    return (
      <Link
        href={href}
        className={buttonClasses(variant, size, className)}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...rest}
      >
        {children}
        <Icon kind={external && iconKind !== "none" ? "external" : iconKind} />
      </Link>
    );
  }

  const {
    href: _href,
    variant = "primary",
    size = "md",
    icon,
    className,
    children,
    type,
    ...rest
  } = props;
  return (
    <button type={type ?? "button"} className={buttonClasses(variant, size, className)} {...rest}>
      {children}
      <Icon kind={icon ?? defaultIcon(variant)} />
    </button>
  );
}

function defaultIcon(variant: ButtonVariant): NonNullable<CommonProps["icon"]> {
  return variant === "primary" || variant === "link" ? "arrow" : "none";
}
