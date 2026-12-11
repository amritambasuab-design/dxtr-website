/** Home page copy. No client names, statistics or testimonials until verified ones are supplied. */
export const home = {
  seo: {
    title: "DXTR Solutions: One partner for your entire India journey",
    description:
      "DXTR Solutions helps international companies enter, set up and operate in India: strategy, incorporation, workspace, hiring, technology, accounting and compliance through one team.",
  },
  hero: {
    eyebrow: "India market entry and operations",
    titleBefore: "One partner for your",
    titleEm: "entire",
    titleAfter: "India journey.",
    lead: "From the first decision about India to running a compliant operation, DXTR Solutions brings strategy, set-up and day-to-day operations together under one accountable team.",
    primary: { label: "Book a consultation", href: "/book-a-consultation" },
    secondary: { label: "Follow the India Entry Journey", href: "/india-entry-journey" },
    stages: [
      { label: "Enter", detail: "Decide, structure and incorporate" },
      { label: "Set up", detail: "Hire, house and equip your team" },
      { label: "Operate", detail: "Run finance and compliance" },
    ],
  },
  trust: {
    label: "Partners and accreditations",
    empty: "Partner and accreditation logos will appear here once added in Wix.",
  },
  problem: {
    eyebrow: "The problem",
    title: "Entering India usually means managing a dozen separate providers.",
    lead: "Lawyers, accountants, company secretaries, recruiters, landlords, IT vendors and banks each handle one piece. Your team becomes the project manager between them, often from another time zone.",
    without: {
      title: "Working with separate providers",
      points: [
        "Each provider sees only their part of the plan",
        "Hand-offs between them fall to your team",
        "Deadlines and dependencies are tracked in several places",
        "No one is accountable for the whole set-up",
      ],
    },
    with: {
      title: "Working with DXTR",
      points: [
        "One team plans and sequences every step",
        "We manage the hand-offs, including with licensed partner firms",
        "One calendar of milestones and obligations",
        "One point of contact accountable for progress",
      ],
    },
  },
  pillars: {
    eyebrow: "Services",
    title: "Eight connected services",
    lead: "Use one service or all eight. They are designed to work together, so each stage of your India operation builds on the last.",
    link: { label: "Explore all services", href: "/services" },
  },
  navigator: {
    eyebrow: "India Entry Navigator",
    title: "Where should you start?",
    lead: "Answer two questions to see which services are likely to matter first. Nothing you select is stored or sent anywhere.",
    stageQuestion: "Where are you today?",
    needsQuestion: "What do you need to sort out next?",
    needsHint: "Choose any that apply.",
    stages: [
      { id: "exploring", label: "Exploring India as an option" },
      { id: "decided", label: "Decided on India, not yet set up" },
      { id: "established", label: "Entity set up, building the operation" },
      { id: "operating", label: "Operating and looking to scale" },
    ],
    needs: [
      { id: "decision", label: "The business case and location" },
      { id: "entity", label: "A legal entity" },
      { id: "people", label: "Hiring people" },
      { id: "space", label: "An office" },
      { id: "systems", label: "IT and systems" },
      { id: "finance", label: "Accounting and tax" },
      { id: "compliance", label: "Compliance and governance" },
      { id: "legal", label: "Legal advice" },
    ],
    resultTitle: "Your suggested starting points",
    resultEmpty: "Choose where you are today to see suggestions.",
    resultNote:
      "This is a starting point, not advice. Every company's situation is different, and a short conversation will tell us more.",
    cta: "Discuss this with us",
    journeyLink: "See the full India Entry Journey",
    reset: "Start again",
  },
  how: {
    eyebrow: "How we work",
    title: "A clear path from first conversation to running operation.",
    steps: [
      {
        label: "Listen",
        detail:
          "We learn what you want the India operation to do and the constraints you work within.",
      },
      {
        label: "Plan",
        detail: "We agree a sequenced plan with costs, owners and milestones before work starts.",
      },
      {
        label: "Deliver",
        detail:
          "We carry out the plan, coordinating licensed partner firms where the law requires them.",
      },
      {
        label: "Run",
        detail: "We support the operation month by month and report progress in one place.",
      },
    ],
  },
  why: {
    eyebrow: "Why DXTR",
    title: "Built around the way foreign companies actually enter India.",
    points: [
      {
        title: "One accountable team",
        body: "One point of contact holds the plan and answers for progress across every service.",
      },
      {
        title: "Connected services",
        body: "Strategy, set-up and operations share the same information, so nothing is lost between stages.",
      },
      {
        title: "Licensed where it matters",
        body: "Legal, audit and certain secretarial work is carried out by independent licensed firms, named on each service page.",
      },
      {
        title: "Plain reporting",
        body: "You always know what is done, what is next and what we need from you.",
      },
    ],
    proof: "[CLIENT EVIDENCE: verified case studies, statistics or testimonials to be supplied]",
  },
  insights: {
    eyebrow: "Insights",
    title: "Latest thinking",
    link: { label: "All insights", href: "/insights" },
    empty: "New articles are on their way.",
    error: "Articles could not be loaded just now.",
  },
  cta: {
    eyebrow: "Start the conversation",
    title: "Tell us where you are on your India journey.",
    body: "A first consultation is a chance to test your plans, ask questions and understand the steps ahead.",
    primary: { label: "Book a consultation", href: "/book-a-consultation" },
    secondary: { label: "Contact us", href: "/contact" },
  },
};

/** Navigator logic: which services matter for each stage and need. Order = priority. */
export const navigatorRules = {
  stage: {
    exploring: ["strategy-consulting", "market-entry"],
    decided: ["market-entry", "talent-and-hiring", "workspace-and-infrastructure"],
    established: ["talent-and-hiring", "workspace-and-infrastructure", "technology-services"],
    operating: ["accounting-and-tax", "compliance-and-company-secretarial", "talent-and-hiring"],
  },
  need: {
    decision: "strategy-consulting",
    entity: "market-entry",
    people: "talent-and-hiring",
    space: "workspace-and-infrastructure",
    systems: "technology-services",
    finance: "accounting-and-tax",
    compliance: "compliance-and-company-secretarial",
    legal: "legal-and-ip",
  },
} as const;
