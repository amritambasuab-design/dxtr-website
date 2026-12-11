import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Building2, Compass, Landmark, Scale, ShieldCheck, Users } from "lucide-react";
import {
  Accordion,
  Badge,
  Button,
  Card,
  Checkbox,
  ChoiceChip,
  ConnectionMap,
  Container,
  CtaBand,
  Em,
  Eyebrow,
  Field,
  FormMessage,
  Heading,
  ImageSlot,
  Input,
  Lead,
  LineGrid,
  JourneySteps,
  Placeholder,
  Section,
  SectionHeader,
  Select,
  Stat,
  Textarea,
} from "@/components/ui";
import { Reveal } from "@/components/ui/reveal";
import { DataLayerDemo } from "./data-layer";
import { styleguide as copy } from "@/content/styleguide";
import { cn } from "@/lib/cn";
import { contrastRatio, grade } from "@/lib/design/contrast";
import { accents, palette, type AccentName } from "@/lib/design/tokens";

export const metadata: Metadata = {
  title: copy.meta.title,
  description: copy.meta.description,
  robots: { index: false, follow: false, nocache: true },
};

/* ------------------------------------------------------------------ */

function SgBlock({
  id,
  title,
  lead,
  children,
  tone = "light",
}: {
  id: string;
  title: string;
  lead: string;
  children: ReactNode;
  tone?: "light" | "alt" | "dark";
}) {
  return (
    <Section
      id={id}
      tone={tone}
      spacing="compact"
      labelledBy={`${id}-title`}
      className="border-t border-line"
    >
      <div className="grid-page gap-y-10">
        <div className="col-span-4 md:col-span-8 lg:col-span-3">
          <Heading level={2} size="sm" id={`${id}-title`}>
            {title}
          </Heading>
          <p className="mt-3 text-muted">{lead}</p>
        </div>
        <div className="col-span-4 md:col-span-8 lg:col-span-9">{children}</div>
      </div>
    </Section>
  );
}

function AccentPreview({ accent }: { accent: AccentName }) {
  const a = copy.accents;
  return (
    <div
      data-accent={accent}
      className="flex flex-col overflow-hidden rounded-lg border border-line"
    >
      <div className="px-6 pt-6 pb-4">
        <p className="eyebrow text-muted">{accents[accent].label}</p>
        <p className="mt-2 text-muted">{accents[accent].description}</p>
      </div>
      {/* Light */}
      <div data-tone="light" className="relative p-6 md:p-8">
        <Eyebrow>{a.sampleEyebrow}</Eyebrow>
        <p className="mt-4 font-display text-4xl">
          {a.sampleTitleStart} <Em>{a.sampleTitleEm}</Em> {a.sampleTitleEnd}
        </p>
        <p className="mt-4 max-w-md text-muted">{a.sampleLead}</p>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Button href="#accents">{a.primary}</Button>
          <Button href="#accents" variant="secondary">
            {a.secondary}
          </Button>
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <Button href="#accents" variant="link">
            {a.link}
          </Button>
          <Badge variant="soft">{a.badge}</Badge>
        </div>
      </div>
      {/* Dark */}
      <div data-tone="dark" className="relative overflow-hidden p-6 md:p-8">
        <ConnectionMap className="text-white/40" animated={false} />
        <div className="relative">
          <Eyebrow>{a.sampleEyebrow}</Eyebrow>
          <p className="mt-4 font-display text-4xl">
            {a.sampleTitleStart} <Em>{a.sampleTitleEm}</Em> {a.sampleTitleEnd}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href="#accents">{a.primary}</Button>
            <Button href="#accents" variant="secondary">
              {a.secondary}
            </Button>
          </div>
        </div>
      </div>
      <div data-tone="light" className="grid grid-cols-3 gap-px border-t border-line bg-line">
        {(["accent", "accent-ink-light", "accent-ink-dark"] as const).map((v) => (
          <div key={v} className="bg-surface p-4">
            <span
              className="block h-10 rounded-sm"
              style={{ background: `var(--${v})` }}
              aria-hidden="true"
            />
            <p className="mt-2 font-mono text-2xs text-muted">--{v}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

type Pair = { label: string; fg: string; bg: string; use: "text" | "ui" };

function contrastPairs(): { group: string; pairs: Pair[] }[] {
  const { ink, stone, amber, teal, feedback } = palette;
  return [
    {
      group: "Neutrals",
      pairs: [
        { label: "Body text on paper", fg: ink[950], bg: stone.paper, use: "text" },
        { label: "Muted text on paper", fg: stone[600], bg: stone.paper, use: "text" },
        { label: "Muted text on stone 50", fg: stone[600], bg: stone[50], use: "text" },
        { label: "Muted text on white card", fg: stone[600], bg: "#ffffff", use: "text" },
        { label: "Error text on paper", fg: feedback.error, bg: stone.paper, use: "text" },
        { label: "Control border on white (stone 500)", fg: stone[500], bg: "#ffffff", use: "ui" },
        {
          label: "Control border on paper (stone 500)",
          fg: stone[500],
          bg: stone.paper,
          use: "ui",
        },
        { label: "Paper text on ink 950", fg: stone.paper, bg: ink[950], use: "text" },
        { label: "Muted text on ink 950", fg: ink[300], bg: ink[950], use: "text" },
        { label: "Muted text on ink 800", fg: ink[300], bg: ink[800], use: "text" },
      ],
    },
    {
      group: "Option A: amber",
      pairs: [
        { label: "Button label on amber 400", fg: ink[950], bg: amber[400], use: "text" },
        { label: "Accent text on paper (amber 700)", fg: amber[700], bg: stone.paper, use: "text" },
        { label: "Accent text on ink 950 (amber 300)", fg: amber[300], bg: ink[950], use: "text" },
        { label: "Focus ring on paper", fg: amber[700], bg: stone.paper, use: "ui" },
      ],
    },
    {
      group: "Option B: teal",
      pairs: [
        { label: "Button label on teal 600", fg: "#ffffff", bg: teal[600], use: "text" },
        { label: "Accent text on paper (teal 700)", fg: teal[700], bg: stone.paper, use: "text" },
        { label: "Accent text on ink 950 (teal 300)", fg: teal[300], bg: ink[950], use: "text" },
        { label: "Focus ring on paper", fg: teal[700], bg: stone.paper, use: "ui" },
      ],
    },
  ];
}

function ContrastTable() {
  return (
    <div className="grid gap-10">
      {contrastPairs().map(({ group, pairs }) => (
        <div key={group}>
          <p className="mb-3 eyebrow text-muted">{group}</p>
          <table className="w-full border-collapse text-left">
            <caption className="sr-only">{`Contrast ratios: ${group}`}</caption>
            <thead>
              <tr className="border-b border-line text-xs text-muted">
                <th scope="col" className="py-2 pr-4 font-medium">
                  Sample
                </th>
                <th scope="col" className="py-2 pr-4 font-medium">
                  Pairing
                </th>
                <th scope="col" className="py-2 pr-4 text-right font-medium">
                  Ratio
                </th>
                <th scope="col" className="py-2 text-right font-medium">
                  Result
                </th>
              </tr>
            </thead>
            <tbody>
              {pairs.map((p) => {
                const ratio = contrastRatio(p.fg, p.bg);
                const g = grade(ratio);
                const pass = p.use === "text" ? ratio >= 4.5 : ratio >= 3;
                return (
                  <tr key={p.label} className="border-b border-line">
                    <td className="py-2.5 pr-4">
                      <span
                        className="inline-grid h-9 w-14 place-items-center rounded-sm border border-line text-base font-medium"
                        style={{ color: p.fg, background: p.bg }}
                      >
                        {p.use === "text" ? "Aa" : "■"}
                      </span>
                    </td>
                    <td className="py-2.5 pr-4">
                      {p.label}
                      <span className="mt-0.5 block font-mono text-2xs text-muted sm:ml-2 sm:inline">
                        {p.fg} / {p.bg}
                      </span>
                    </td>
                    <td className="py-2.5 pr-4 text-right font-mono tabular-nums">
                      {ratio.toFixed(2)}:1
                    </td>
                    <td
                      className={cn(
                        "py-2.5 text-right font-medium",
                        pass ? "text-success" : "text-error",
                      )}
                    >
                      {pass ? `Pass (${g})` : `Fail (${g})`}
                      <span className="sr-only">{p.use === "text" ? " for text" : " for UI"}</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ))}
    </div>
  );
}

const typeSteps = [
  { token: "text-7xl", cls: "font-display text-7xl", note: "Display, home hero" },
  { token: "text-6xl", cls: "font-display text-6xl", note: "Page title (h1)" },
  { token: "text-5xl", cls: "font-display text-5xl", note: "Section title (h2)" },
  { token: "text-4xl", cls: "font-display text-4xl", note: "Feature title" },
  { token: "text-3xl", cls: "font-display text-3xl", note: "Sub-section (h3)" },
  { token: "text-2xl", cls: "text-2xl font-medium tracking-[-0.01em]", note: "Sans heading" },
  { token: "text-xl", cls: "text-xl font-medium tracking-[-0.01em]", note: "Card title (h4)" },
  { token: "text-lg", cls: "text-lg", note: "Lead paragraph" },
  { token: "text-base", cls: "text-base", note: "Body and UI, 17px" },
  { token: "text-xs", cls: "text-xs", note: "Meta, captions" },
  { token: "text-2xs", cls: "text-2xs", note: "Labels on imagery only" },
];

const faqDemo = [
  {
    id: "q1",
    question: "Can we hire in India before we set up an entity?",
    answer: (
      <p>
        Example answer for layout only. Final FAQ copy is written per service page and reviewed
        before launch.
      </p>
    ),
  },
  {
    id: "q2",
    question: "How long does incorporation usually take?",
    answer: (
      <p>
        Example answer for layout only. Timelines will be confirmed by the client:{" "}
        <Placeholder>[TIMELINE: typical incorporation]</Placeholder>
      </p>
    ),
  },
  {
    id: "q3",
    question: "Who is our day-to-day contact?",
    answer: <p>Example answer for layout only.</p>,
  },
];

/* ------------------------------------------------------------------ */

export default function StyleguidePage() {
  return (
    <main id="main">
      <Section tone="dark" className="overflow-hidden" labelledBy="sg-title">
        {/* Fade the map out behind the text column so the hub never sits under copy. */}
        <ConnectionMap className="[mask-image:linear-gradient(to_right,transparent_15%,black_70%)] text-white/30 max-lg:opacity-50" />
        <div className="relative max-w-3xl">
          <Eyebrow>{copy.intro.eyebrow}</Eyebrow>
          <Heading level={1} size="display" id="sg-title" className="mt-6">
            {copy.intro.title}
          </Heading>
          <Lead className="mt-6">{copy.intro.lead}</Lead>
        </div>
      </Section>

      <Section id="accents" labelledBy="accents-title" spacing="compact">
        <SectionHeader
          id="accents-title"
          title={copy.accents.title}
          lead={copy.accents.lead}
          align="split"
          size="md"
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <AccentPreview accent="amber" />
          <AccentPreview accent="teal" />
        </div>
        <p className="mt-6 font-mono text-xs text-muted">{copy.accents.howToChoose}</p>
      </Section>

      <SgBlock id="palette" title={copy.sections.palette.title} lead={copy.sections.palette.lead}>
        <div className="grid gap-8">
          {Object.entries(palette)
            .filter(([group]) => group !== "feedback")
            .map(([group, shades]) => (
              <div key={group}>
                <p className="mb-3 eyebrow text-muted">{group}</p>
                <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-8">
                  {Object.entries(shades).map(([shade, hex]) => (
                    <div key={shade}>
                      <span
                        className="block aspect-[4/3] rounded-sm border border-line"
                        style={{ background: hex }}
                        aria-hidden="true"
                      />
                      <p className="mt-2 text-xs font-medium">
                        {group} {shade}
                      </p>
                      <p className="font-mono text-2xs text-muted">{hex}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
        </div>
      </SgBlock>

      <SgBlock
        id="contrast"
        title={copy.sections.contrast.title}
        lead={copy.sections.contrast.lead}
      >
        <ContrastTable />
      </SgBlock>

      <SgBlock id="type" title={copy.sections.type.title} lead={copy.sections.type.lead}>
        <div className="divide-y divide-line border-y border-line">
          {typeSteps.map((s) => (
            <div
              key={s.token}
              className="grid gap-2 py-5 md:grid-cols-[10rem_1fr] md:items-baseline"
            >
              <div>
                <p className="font-mono text-xs">{s.token}</p>
                <p className="text-xs text-muted">{s.note}</p>
              </div>
              <p className={cn(s.cls, "truncate")}>{copy.sections.type.specimen}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          <div>
            <p className="mb-3 eyebrow text-muted">Body, max measure 40rem</p>
            <p className="max-w-prose">{copy.sections.type.body}</p>
          </div>
          <div>
            <p className="mb-3 eyebrow text-muted">Display with italic emphasis</p>
            <p className="font-display text-5xl">
              One partner for your <Em>entire</Em> India journey.
            </p>
          </div>
        </div>
      </SgBlock>

      <SgBlock id="buttons" title={copy.sections.buttons.title} lead={copy.sections.buttons.lead}>
        <div className="grid gap-4">
          {(["light", "dark"] as const).map((tone) => (
            <div
              key={tone}
              data-tone={tone}
              className="flex flex-wrap items-center gap-3 rounded-md border border-line p-6"
            >
              <Button href="#buttons" size="lg">
                Book a consultation
              </Button>
              <Button href="#buttons">Primary</Button>
              <Button href="#buttons" variant="secondary">
                Secondary
              </Button>
              <Button variant="ghost">Ghost</Button>
              <Button href="#buttons" variant="link">
                Text link
              </Button>
              <Button disabled>Disabled</Button>
            </div>
          ))}
        </div>
      </SgBlock>

      <SgBlock
        id="cards"
        title={copy.sections.cards.title}
        lead={copy.sections.cards.lead}
        tone="alt"
      >
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          <Card
            href="#cards"
            icon={<Landmark strokeWidth={1.25} />}
            title="Market Entry and Incorporation"
          >
            Entity selection, incorporation, FDI routing and statutory registrations.
          </Card>
          <Card
            href="#cards"
            icon={<Users strokeWidth={1.25} />}
            title="Talent, Hiring and Employer of Record"
          >
            Recruitment, leadership search and hiring before you have an entity.
          </Card>
          <Card
            href="#cards"
            variant="raised"
            media={<ImageSlot label="Insight cover image" ratio="16/9" className="rounded-none" />}
            eyebrow="Tax / 6 min read"
            title="[DEMO POST TITLE]"
            footer="[AUTHOR NAME] / 11 Dec 2026"
          >
            Excerpt text from the Wix Blog post. Demo content only.
          </Card>
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          <Badge>Outline badge</Badge>
          <Badge variant="soft">Soft badge</Badge>
          <Badge variant="solid">Solid badge</Badge>
        </div>
      </SgBlock>

      <SgBlock id="stats" title={copy.sections.stats.title} lead={copy.sections.stats.lead}>
        <div className="grid gap-8 sm:grid-cols-3">
          <Stat value={1234} label={copy.sections.stats.demoLabel} />
          <Stat value="[STAT: entities incorporated]" label="Entities incorporated" />
          <Stat value="[STAT: countries served]" label="Client home countries" />
        </div>
        <p className="mt-8 text-muted">
          Inline placeholders look like this: <Placeholder>[LEADER NAME, TITLE]</Placeholder>
        </p>
      </SgBlock>

      <SgBlock
        id="accordion"
        title={copy.sections.accordion.title}
        lead={copy.sections.accordion.lead}
      >
        <Accordion items={faqDemo} />
      </SgBlock>

      <SgBlock id="journey" title={copy.sections.journey.title} lead={copy.sections.journey.lead}>
        <JourneySteps
          activeIndex={2}
          steps={[
            { label: "Listen", detail: "Understand your plans and constraints." },
            { label: "Plan", detail: "Agree scope, sequence and owners." },
            { label: "Set up", detail: "Deliver entity, workspace, people and systems." },
            { label: "Run", detail: "Operate finance, tax and compliance." },
            { label: "Scale", detail: "Grow with the same partner." },
          ]}
        />
        <div className="mt-14 grid gap-10 md:grid-cols-2">
          <JourneySteps
            orientation="vertical"
            activeIndex={1}
            steps={[
              { label: "Exploring India" },
              { label: "Strategy Consulting" },
              { label: "Market Entry and Incorporation" },
              { label: "Book a consultation" },
            ]}
          />
          <p className="text-muted">
            On full pages the line runs in the left gutter from section to section. Sections opt in
            with <code className="font-mono text-xs">{"<Section journey>"}</code>. It is hidden
            below 1024px, where the margin is too narrow.
          </p>
        </div>
      </SgBlock>

      <SgBlock id="imagery" title={copy.sections.imagery.title} lead={copy.sections.imagery.lead}>
        <div data-tone="dark" className="relative h-80 overflow-hidden rounded-lg">
          <ConnectionMap className="text-white/45" />
        </div>
        <div className="mt-5 grid gap-5 sm:grid-cols-3">
          <div className="relative aspect-[4/3] overflow-hidden rounded-md border border-line bg-surface-alt">
            <LineGrid className="text-[var(--stone-300)]" size={28} />
          </div>
          <ImageSlot label="Office interior, Bengaluru" />
          <ImageSlot label="Leadership portrait" ratio="4/3" tone="dark" />
        </div>
      </SgBlock>

      <SgBlock id="forms" title={copy.sections.forms.title} lead={copy.sections.forms.lead}>
        <form className="grid max-w-2xl gap-6" action="#" aria-label="Form controls demonstration">
          <div className="grid gap-6 sm:grid-cols-2">
            <Field id="sg-name" label="Full name" required>
              {(d) => (
                <Input id="sg-name" name="name" autoComplete="name" aria-describedby={d} required />
              )}
            </Field>
            <Field
              id="sg-email"
              label="Work email"
              required
              error="Enter a work email address, like name@company.com"
            >
              {(d) => (
                <Input
                  id="sg-email"
                  type="email"
                  defaultValue="name@"
                  aria-invalid="true"
                  aria-describedby={d}
                  required
                />
              )}
            </Field>
          </div>
          <Field
            id="sg-timeline"
            label="Timeline"
            hint="When do you expect to start operating in India?"
          >
            {(d) => (
              <Select id="sg-timeline" aria-describedby={d} defaultValue="">
                <option value="" disabled>
                  Select a timeline
                </option>
                <option>Within 3 months</option>
                <option>3 to 6 months</option>
                <option>6 to 12 months</option>
                <option>Exploring</option>
              </Select>
            )}
          </Field>
          <fieldset>
            <legend className="mb-3 font-medium">Services of interest</legend>
            <div className="flex flex-wrap gap-2">
              {["Market entry", "Workspace", "Hiring and EOR", "Tax", "Compliance"].map((s, i) => (
                <ChoiceChip
                  key={s}
                  id={`sg-svc-${i}`}
                  name="services"
                  value={s}
                  label={s}
                  defaultChecked={i === 2}
                />
              ))}
            </div>
          </fieldset>
          <Field id="sg-msg" label="Message">
            {(d) => <Textarea id="sg-msg" aria-describedby={d} />}
          </Field>
          <Checkbox
            id="sg-consent"
            label={
              <>
                I agree to DXTR Solutions processing my details as described in the{" "}
                <a
                  href="/legal/privacy"
                  className="underline decoration-accent-ink underline-offset-4"
                >
                  Privacy Policy
                </a>
                .
              </>
            }
          />
          <div className="grid gap-4">
            <FormMessage kind="success" title="Thank you. Your enquiry has been sent.">
              We will reply within [RESPONSE TIME].
            </FormMessage>
            <FormMessage kind="error" title="Your enquiry could not be sent.">
              Please try again, or email us at [CONTACT EMAIL].
            </FormMessage>
          </div>
        </form>
      </SgBlock>

      <SgBlock id="shape" title={copy.sections.shape.title} lead={copy.sections.shape.lead}>
        <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
          {[
            ["rounded-xs", "2px"],
            ["rounded-sm", "4px, inputs"],
            ["rounded-md", "8px, cards"],
            ["rounded-lg", "14px, panels"],
          ].map(([cls, note]) => (
            <div key={cls}>
              <span
                className={cn("block aspect-square border border-line-strong bg-surface-alt", cls)}
              />
              <p className="mt-2 font-mono text-xs">{cls}</p>
              <p className="text-xs text-muted">{note}</p>
            </div>
          ))}
          {[
            ["shadow-sm", "Resting"],
            ["shadow-md", "Hover"],
            ["shadow-lg", "Overlays, menus"],
          ].map(([cls, note]) => (
            <div key={cls}>
              <span className={cn("block aspect-square rounded-md bg-raised", cls)} />
              <p className="mt-2 font-mono text-xs">{cls}</p>
              <p className="text-xs text-muted">{note}</p>
            </div>
          ))}
        </div>
      </SgBlock>

      <SgBlock id="data" title={copy.sections.data.title} lead={copy.sections.data.lead}>
        <DataLayerDemo />
      </SgBlock>

      <SgBlock id="motion" title={copy.sections.motion.title} lead={copy.sections.motion.lead}>
        <div className="grid gap-5 sm:grid-cols-3">
          {[
            { icon: <Compass strokeWidth={1.25} />, t: "Strategy" },
            { icon: <Building2 strokeWidth={1.25} />, t: "Workspace" },
            { icon: <ShieldCheck strokeWidth={1.25} />, t: "Compliance" },
          ].map((c, i) => (
            <Reveal key={c.t} delay={i * 0.08}>
              <Card icon={c.icon} title={c.t}>
                Reveals with an 80ms stagger.
              </Card>
            </Reveal>
          ))}
        </div>
        <div className="mt-6 flex items-center gap-3 text-muted">
          <Scale aria-hidden="true" className="size-5" strokeWidth={1.25} />
          <span>Icons: Lucide at 1.25 stroke for illustration, 1.75 inside controls.</span>
        </div>
      </SgBlock>

      <CtaBand
        eyebrow={copy.cta.eyebrow}
        title={copy.cta.title}
        body={copy.cta.body}
        primary={copy.cta.primary}
        secondary={copy.cta.secondary}
      />

      <Container className="py-10">
        <p className="font-mono text-xs text-muted">
          /styleguide is excluded from navigation, sitemap and search indexing.
        </p>
      </Container>
    </main>
  );
}
