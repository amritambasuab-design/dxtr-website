/** Copy for the India Entry Journey, Who we serve, About, Careers, Contact and Consultation pages. */

export const journeyPage = {
  seo: {
    title: "The India Entry Journey",
    description:
      "The stages of entering India, from the first decision to steady operations, and where DXTR Solutions supports each one.",
  },
  hero: {
    eyebrow: "The India Entry Journey",
    title: "From first question to a running operation.",
    lead: "Entering India is a sequence of linked decisions. This page sets out the stages most companies move through, what each involves and where we can help.",
  },
  stagesLabel: "Stages of the journey",
  stageWord: "Stage",
  servicesLabel: "Where we help",
  outputsLabel: "What you come away with",
  stages: [
    {
      id: "decide",
      title: "Decide",
      summary: "Test whether India fits your plans, and in what form.",
      detail:
        "Market and opportunity assessment, choice of entry model (subsidiary, branch, liaison office, partner or capability centre), location shortlist and an outline business case.",
      outputs: ["Entry options compared", "Location shortlist", "Outline business case"],
      services: ["strategy-consulting"],
    },
    {
      id: "plan",
      title: "Plan",
      summary: "Turn the decision into a sequenced, costed plan.",
      detail:
        "Structure, timeline, budget and owners for each workstream, with the regulatory steps mapped so nothing waits on something forgotten.",
      outputs: ["Entry roadmap", "Workstream owners", "Budget and timeline"],
      services: ["strategy-consulting", "market-entry"],
    },
    {
      id: "establish",
      title: "Establish",
      summary: "Create the legal entity and register it properly.",
      detail:
        "Incorporation, tax and statutory registrations, foreign investment reporting and bank accounts, coordinated with the relevant professional firms.",
      outputs: ["Incorporated entity", "Registrations in place", "Operating bank account"],
      services: ["market-entry", "legal-and-ip", "compliance-and-company-secretarial"],
    },
    {
      id: "set-up",
      title: "Set up",
      summary: "Put the people, place and systems in position.",
      detail:
        "Workspace selection and fit-out, the first hires or an Employer of Record arrangement, and the technology the team needs on day one.",
      outputs: ["Workspace ready", "First team hired", "Core systems live"],
      services: ["workspace-and-infrastructure", "talent-and-hiring", "technology-services"],
    },
    {
      id: "operate",
      title: "Operate",
      summary: "Run the business with the recurring obligations handled.",
      detail:
        "Accounting, tax filings, payroll, company secretarial work and compliance calendars, delivered by qualified professionals where the law requires it.",
      outputs: ["Compliance calendar", "Monthly reporting", "Filings on time"],
      services: ["accounting-and-tax", "compliance-and-company-secretarial", "legal-and-ip"],
    },
    {
      id: "grow",
      title: "Grow",
      summary: "Scale what works and review what needs to change.",
      detail:
        "Additional hiring, new locations, changes to structure and periodic reviews of cost, risk and performance.",
      outputs: ["Growth plan", "Structure review", "Expanded team"],
      services: ["strategy-consulting", "talent-and-hiring"],
    },
  ],
  timingNote:
    "[REVIEW: typical durations for each stage, to be confirmed by DXTR before any are published. Do not show estimates until they are confirmed.]",
};

export const whoWeServePage = {
  seo: {
    title: "Who we serve",
    description:
      "DXTR Solutions works with international companies entering India, groups building capability centres and businesses already operating in India.",
  },
  hero: {
    eyebrow: "Who we serve",
    title: "Companies at different points on the same journey.",
    lead: "Our clients differ in size and sector, but most are in one of the situations below.",
  },
  audiences: [
    {
      id: "first-entry",
      title: "Companies entering India for the first time",
      body: "You are assessing India or have decided to enter, and need a clear route from decision to an operating entity.",
      needs: [
        "Entry model and location",
        "Incorporation and registrations",
        "First hires and workspace",
      ],
      services: ["strategy-consulting", "market-entry", "talent-and-hiring"],
    },
    {
      id: "capability-centres",
      title: "Groups building a capability centre",
      body: "You plan a Global Capability Centre or delivery centre and need location, structure, talent and premises brought together.",
      needs: [
        "Operating model and location",
        "Leadership and team hiring",
        "Workspace and technology",
      ],
      services: ["strategy-consulting", "talent-and-hiring", "workspace-and-infrastructure"],
    },
    {
      id: "established",
      title: "Businesses already operating in India",
      body: "You have an Indian entity and want one partner to manage recurring finance, compliance and secretarial work.",
      needs: ["Accounting and tax filings", "Company secretarial work", "Compliance calendars"],
      services: ["accounting-and-tax", "compliance-and-company-secretarial"],
    },
    {
      id: "advisers",
      title: "Advisers and investors",
      body: "You support a client or portfolio company with India plans and need a practical delivery partner on the ground.",
      needs: ["Due diligence support", "Set-up delivery", "Ongoing operations"],
      services: ["market-entry", "strategy-consulting"],
    },
  ],
  sectorsTitle: "Sectors",
  sectorsNote:
    "[REVIEW: list the sectors DXTR actively serves. Only include sectors with real client experience.]",
  evidenceNote:
    "[CLIENT EVIDENCE: case studies or client names may be added here only with written client permission.]",
};

export const aboutPage = {
  seo: {
    title: "About us",
    description:
      "DXTR Solutions is a single partner for companies entering, setting up and operating in India.",
  },
  hero: {
    eyebrow: "About DXTR Solutions",
    title: "One accountable partner for the whole India journey.",
    lead: "We bring strategy, set-up and day-to-day operations under one coordinated team, working with qualified professional firms where the law requires it.",
  },
  story: {
    title: "Why we exist",
    body: [
      "[COMPANY STORY: founding year, founders and the reason DXTR was set up. To be written by DXTR.]",
      "Companies entering India often coordinate many separate advisers: consultants, lawyers, accountants, recruiters and property agents. Gaps between them cause delays. DXTR exists to close those gaps.",
    ],
  },
  principles: {
    title: "How we work",
    items: [
      {
        title: "One plan",
        body: "Every workstream sits in a single plan with clear owners and dates.",
      },
      {
        title: "Plain advice",
        body: "We explain options and trade-offs in plain language, in writing.",
      },
      {
        title: "Qualified where it matters",
        body: "Regulated work is delivered by firms and professionals licensed to do it.",
      },
      { title: "Clear fees", body: "Scope and fees are agreed before work begins." },
    ],
  },
  leadership: {
    title: "Leadership",
    note: "[LEADERSHIP: names, roles, photos and short biographies to be provided by DXTR.]",
    people: [
      { name: "[NAME]", role: "[ROLE]" },
      { name: "[NAME]", role: "[ROLE]" },
      { name: "[NAME]", role: "[ROLE]" },
    ],
  },
  offices: {
    title: "Offices",
    hq: "Head office",
    directions: "Get directions",
    empty: "Office details will be published soon.",
    error: "Office details could not be loaded.",
  },
};

export const careersPage = {
  seo: {
    title: "Careers",
    description: "Open roles at DXTR Solutions, and how we hire.",
  },
  hero: {
    eyebrow: "Careers",
    title: "Help companies build their future in India.",
    lead: "We hire people who are thorough, clear and good with clients. See the open roles below.",
  },
  filters: {
    label: "Filter roles",
    function: "Function",
    location: "Location",
    any: "All",
    apply: "Apply filters",
    reset: "Clear filters",
  },
  results: (n: number) => `${n} open ${n === 1 ? "role" : "roles"}`,
  empty: {
    title: "No open roles match",
    body: "Try clearing the filters, or send a speculative application to [CAREERS EMAIL].",
  },
  noJobs: {
    title: "No open roles right now",
    body: "We publish new roles here. You are welcome to send a speculative application to [CAREERS EMAIL].",
  },
  error: { title: "Roles could not be loaded", body: "Please try again in a moment." },
  apply: "Apply",
  viewRole: "View role",
  posted: "Posted",
  backToRoles: "All open roles",
  howWeHire: {
    title: "How we hire",
    steps: [
      {
        label: "Application",
        detail: "Send your CV and a short note on why the role interests you.",
      },
      {
        label: "First conversation",
        detail: "A call with the hiring manager about the role and your experience.",
      },
      {
        label: "Working session",
        detail: "A practical exercise based on the kind of work you would do.",
      },
      { label: "Offer", detail: "We aim to decide quickly and explain our reasons either way." },
    ],
  },
  equalOpportunity:
    "DXTR Solutions is an equal opportunity employer. [REVIEW: confirm the equal opportunity statement with HR.]",
};

export const contactPage = {
  seo: {
    title: "Contact us",
    description:
      "Get in touch with DXTR Solutions about entering, setting up or operating in India.",
  },
  hero: {
    eyebrow: "Contact",
    title: "Tell us what you are working on.",
    lead: "Send a message and the right person in our team will reply.",
  },
  details: {
    title: "Other ways to reach us",
    email: "Email",
    phone: "Phone",
    offices: "Offices",
  },
  submit: "Send message",
  sending: "Sending",
};

export const consultationPage = {
  seo: {
    title: "Book a consultation",
    description:
      "Request a first consultation with DXTR Solutions to discuss your plans for India.",
  },
  hero: {
    eyebrow: "Book a consultation",
    title: "Start with a conversation.",
    lead: "Tell us about your plans. We will suggest a time to talk and who from our team should join.",
  },
  expect: {
    title: "What to expect",
    items: [
      "A reply within [RESPONSE TIME] to arrange a call.",
      "A conversation about where you are and what you need.",
      "A written summary of suggested next steps.",
      "[REVIEW: confirm whether the first consultation is free of charge.]",
    ],
  },
  submit: "Request a consultation",
  sending: "Sending",
};

export const enquiryFormCopy = {
  name: "Full name",
  email: "Work email",
  company: "Company",
  country: "Country",
  countryPlaceholder: "Select a country",
  services: "Services of interest",
  servicesHint: "Select all that apply.",
  timeline: "Timeline",
  timelinePlaceholder: "Select a timeline",
  message: "Message",
  messageHint: "What would you like to discuss?",
  optional: "Optional",
  privacy: "Privacy Policy",
  required: "Fields without “Optional” are required.",
};
