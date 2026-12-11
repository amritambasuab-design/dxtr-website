/** Copy for the internal /styleguide page. */
export const styleguide = {
  meta: {
    title: "Design system",
    description: "Internal reference for the DXTR Solutions design system. Not for public use.",
  },
  intro: {
    eyebrow: "Internal / not indexed",
    title: "DXTR design system",
    lead: "Tokens, type, components and motion for the DXTR Solutions website. Two accent options are shown side by side below for the client to choose. Every pairing on this page is checked against WCAG 2.2 AA.",
  },
  accents: {
    title: "Choose an accent",
    lead: "The navy anchor and stone neutrals stay the same. Only the signature accent changes. It is used sparingly: primary calls to action, small highlights and the journey line.",
    sampleEyebrow: "Market entry",
    sampleTitleStart: "One partner for your",
    sampleTitleEm: "entire",
    sampleTitleEnd: "India journey.",
    sampleLead:
      "From the decision to enter India through to day-to-day operations. One point of contact for every function.",
    primary: "Book a consultation",
    secondary: "Explore the India journey",
    link: "Read the journey",
    badge: "Compliance",
    howToChoose:
      "To set the accent site-wide, change NEXT_PUBLIC_ACCENT to amber or teal and redeploy.",
  },
  sections: {
    palette: {
      title: "Colour",
      lead: "Primitive colours. Components never use these directly; they use semantic tokens that switch between light and dark sections.",
    },
    contrast: {
      title: "Contrast checks",
      lead: "Every text and UI pairing used in components, computed from the tokens. AA needs 4.5:1 for body text and 3:1 for large text and UI boundaries.",
    },
    type: {
      title: "Typography",
      lead: "Instrument Serif for display headlines, Geist for body and interface. A strict major-third scale (1.25) on a 17px root; display sizes are fluid between adjacent steps.",
      specimen: "Entering India, with one partner",
      body: "DXTR Solutions helps international companies enter, set up and operate in India. One team coordinates entity set-up, workspace, hiring, technology, legal, tax and compliance, so leadership deals with one partner instead of eight vendors.",
    },
    buttons: {
      title: "Buttons",
      lead: "Primary for the single most important action in a view. Secondary for alternatives. Link for inline actions.",
    },
    cards: {
      title: "Cards",
      lead: "Whole-card links with a single accessible name. Hover lifts the card and moves the arrow.",
    },
    stats: {
      title: "Stats and placeholders",
      lead: "Numbers count up once in view. No statistic is ever invented: until the client supplies a figure, the slot shows a placeholder.",
      demoLabel: "Counter demonstration only, not a real figure",
    },
    accordion: {
      title: "Accordion",
      lead: "Native details and summary. Works without JavaScript and with the keyboard.",
    },
    journey: {
      title: "The journey line",
      lead: "The recurring motif: a hairline that runs down the left gutter of journey sections, with a node at each stage. Also used for step sequences.",
    },
    imagery: {
      title: "Imagery and patterns",
      lead: "Abstract and architectural. The connection map shows global origins converging on one node. Labelled slots mark where real photography goes.",
    },
    forms: {
      title: "Form controls",
      lead: "Labels above fields, hints and errors linked with aria-describedby, and a visible focus ring.",
    },
    shape: {
      title: "Shape and elevation",
      lead: "Restrained radii and soft, navy-tinted shadows.",
    },
    data: {
      title: "Data layer",
      lead: "Every Wix read, with its source: mock until WIX_CLIENT_ID is set, then wix. Below: the standard empty, error and loading states for Wix-backed sections.",
    },
    motion: {
      title: "Motion",
      lead: "Fade and rise on scroll, smooth counters, tactile hovers. Everything is disabled under prefers-reduced-motion.",
    },
  },
  cta: {
    eyebrow: "Closing band",
    title: "Planning your India entry?",
    body: "Talk to us about where you are now and what you need next.",
    primary: { label: "Book a consultation", href: "/contact" },
    secondary: { label: "Explore the India journey", href: "/india-entry-journey" },
  },
} as const;
