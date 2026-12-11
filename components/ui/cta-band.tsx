import type { ReactNode } from "react";
import { Button } from "./button";
import { Section } from "./layout";
import { LineGrid } from "./patterns";
import { Eyebrow, Heading } from "./typography";

export type CtaAction = { label: string; href: string };

type CtaBandProps = {
  eyebrow?: string;
  title: ReactNode;
  body?: ReactNode;
  primary: CtaAction;
  secondary?: CtaAction;
  id?: string;
};

/** Dark closing band used at the foot of most pages. */
export function CtaBand({ eyebrow, title, body, primary, secondary, id = "cta" }: CtaBandProps) {
  const headingId = `${id}-title`;
  return (
    <Section tone="dark" id={id} labelledBy={headingId} className="overflow-hidden">
      <LineGrid className="text-white/[0.07]" />
      <div className="relative grid-page items-end gap-y-10">
        <div className="col-span-4 md:col-span-8 lg:col-span-7">
          {eyebrow ? <Eyebrow className="mb-5">{eyebrow}</Eyebrow> : null}
          <Heading level={2} size="lg" id={headingId}>
            {title}
          </Heading>
          {body ? <p className="mt-6 max-w-prose text-lg text-muted">{body}</p> : null}
        </div>
        <div className="col-span-4 flex flex-wrap gap-3 md:col-span-8 lg:col-span-4 lg:col-start-9 lg:justify-end">
          <Button href={primary.href} size="lg">
            {primary.label}
          </Button>
          {secondary ? (
            <Button href={secondary.href} variant="secondary" size="lg">
              {secondary.label}
            </Button>
          ) : null}
        </div>
      </div>
    </Section>
  );
}
