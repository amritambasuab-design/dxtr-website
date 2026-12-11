/**
 * The eight service pillars. Typed content, edited in code (not Wix), because
 * these pages carry regulated wording that must go through professional review.
 *
 * Rules for this file:
 * - British English, plain language, no exclamation marks.
 * - No client names, statistics, timelines or outcomes that have not been verified.
 * - Regulated pillars (legal, accounting and tax, company secretarial) stay factual
 *   and descriptive. They carry a disclaimer and are listed in PLACEHOLDERS.md for review.
 */

export type ServiceIcon =
  "compass" | "landmark" | "building" | "users" | "cpu" | "scale" | "calculator" | "shield";

export type ServiceGroup = "enter" | "setup" | "operate";

export type Regulation = {
  /** Professional body whose rules apply to how this service is described. */
  body: string;
  /** Who delivers the reserved parts of the service. */
  deliveredBy: string;
  /** Short notice shown at the top of the page. */
  notice: string;
};

export type Service = {
  slug: string;
  name: string;
  /** Short label for menus and chips. */
  shortName: string;
  group: ServiceGroup;
  icon: ServiceIcon;
  /** One sentence for cards and menus. */
  summary: string;
  hero: { eyebrow: string; title: string; lead: string };
  overview: string[];
  capabilities: { title: string; body: string }[];
  approach: { label: string; detail: string }[];
  deliverables: string[];
  whoFor: { title: string; body: string }[];
  faqs: { id: string; question: string; answer: string }[];
  related: string[];
  regulated?: Regulation;
  seo: { title: string; description: string };
};

export const serviceGroups: Record<ServiceGroup, { label: string; description: string }> = {
  enter: {
    label: "Enter",
    description: "Decide whether, where and how to enter India.",
  },
  setup: {
    label: "Set up",
    description: "Put the people, places and systems in place.",
  },
  operate: {
    label: "Operate",
    description: "Run the business compliantly, month after month.",
  },
};

export const services: Service[] = [
  {
    slug: "strategy-consulting",
    name: "Strategy consulting",
    shortName: "Strategy",
    group: "enter",
    icon: "compass",
    summary: "Market assessment, location choice and entry planning before you commit capital.",
    hero: {
      eyebrow: "Strategy consulting",
      title: "Decide on India with evidence, not instinct.",
      lead: "We help leadership teams test the case for India, choose the right model and location, and plan an entry they can defend to their board.",
    },
    overview: [
      "India is not one market. Costs, talent pools, state incentives and regulatory routes differ by city and by sector, and the right entry model depends on what you want the India operation to do.",
      "We work with your leadership team to frame the decision, gather the facts that matter, and turn them into a plan with clear choices, costs and risks. Where a decision needs specialist input on law or tax, we bring that in early so the plan holds up.",
    ],
    capabilities: [
      {
        title: "Market and opportunity assessment",
        body: "Demand, competition, pricing and channel structure for your sector, drawn from primary and secondary research.",
      },
      {
        title: "Entry model selection",
        body: "Subsidiary, branch, liaison office, partnership, Employer of Record or a global capability centre: the options set out against your goals.",
      },
      {
        title: "Location strategy",
        body: "City and state comparison on talent availability, cost, infrastructure, incentives and ease of operation.",
      },
      {
        title: "Business case and financial model",
        body: "Set-up and run costs, phasing and sensitivities, built so your finance team can test the assumptions.",
      },
      {
        title: "Entry roadmap",
        body: "A sequenced plan covering approvals, incorporation, hiring, premises and systems, with owners and dependencies.",
      },
    ],
    approach: [
      { label: "Frame", detail: "Agree the decision to be made and the questions that settle it." },
      { label: "Research", detail: "Gather market, cost and regulatory facts for each option." },
      { label: "Compare", detail: "Assess options against your criteria with leadership." },
      { label: "Plan", detail: "Turn the chosen option into a costed, sequenced roadmap." },
    ],
    deliverables: [
      "Decision paper for your board or investment committee",
      "Option comparison of entry models and locations",
      "Financial model with set-up and run costs",
      "Entry roadmap with milestones and owners",
    ],
    whoFor: [
      {
        title: "Companies considering India for the first time",
        body: "You need a clear view of whether and how before you spend on set-up.",
      },
      {
        title: "Firms planning a capability centre",
        body: "You are weighing India against other locations for a technology, operations or shared services centre.",
      },
      {
        title: "Investors and portfolio companies",
        body: "You want an independent view of an India expansion plan.",
      },
    ],
    faqs: [
      {
        id: "strategy-when",
        question: "When should we involve you?",
        answer:
          "Ideally before a location or entity type has been chosen. Early decisions, such as the entity structure and the state you register in, affect tax, hiring and compliance for years, so it is easier to get them right at the start.",
      },
      {
        id: "strategy-sector",
        question: "Do you cover our sector?",
        answer:
          "Our approach works across sectors. Where a sector has specific foreign investment conditions or licensing, we identify them early and bring in the relevant specialists. Tell us about your plans and we will say plainly whether we are the right fit.",
      },
      {
        id: "strategy-implement",
        question: "Can you also carry out the plan?",
        answer:
          "Yes. The same team can move from strategy into incorporation, hiring, workspace and ongoing operations, so nothing is lost between planning and doing. You can also take the plan and run it with other providers.",
      },
      {
        id: "strategy-gcc",
        question: "Do you help with global capability centres?",
        answer:
          "Yes. We assess locations and operating models for capability centres, including build, build-operate-transfer and Employer of Record routes, and then support the set-up.",
      },
    ],
    related: ["market-entry", "talent-and-hiring", "workspace-and-infrastructure"],
    seo: {
      title: "India market entry strategy consulting",
      description:
        "Market assessment, entry model and location choice, business case and roadmap for companies planning to enter India.",
    },
  },
  {
    slug: "market-entry",
    name: "Market entry and incorporation",
    shortName: "Market entry",
    group: "enter",
    icon: "landmark",
    summary:
      "Entity structuring, incorporation, registrations and approvals to establish your presence.",
    hero: {
      eyebrow: "Market entry and incorporation",
      title: "Establish your Indian entity, correctly, the first time.",
      lead: "From choosing the structure to opening the bank account, we manage the steps and the paperwork to give you a compliant legal presence in India.",
    },
    overview: [
      "Setting up in India involves several authorities and a defined order of steps: name approval, incorporation, tax registrations, foreign investment reporting and bank accounts. Delays usually come from documents prepared in the wrong format or steps taken out of sequence.",
      "We plan the process with you, prepare and check documents before they are filed, and coordinate with the professionals who must sign or certify specific filings. You get one point of contact and a clear view of where things stand.",
    ],
    capabilities: [
      {
        title: "Entity structuring",
        body: "Comparison of a private limited company, limited liability partnership, branch, liaison or project office against your plans.",
      },
      {
        title: "Incorporation",
        body: "Name reservation, constitutional documents, director identification and incorporation filings.",
      },
      {
        title: "Registrations",
        body: "Tax registrations such as PAN, TAN and GST, plus shops and establishments, import-export code and others your activities need.",
      },
      {
        title: "Foreign investment reporting",
        body: "Coordination of the reporting required when foreign capital is brought into the Indian entity.",
      },
      {
        title: "Banking and capital",
        body: "Support opening the company's bank accounts and bringing in initial share capital.",
      },
      {
        title: "Post-incorporation set-up",
        body: "Statutory registers, first board meeting, auditor appointment and the first year's compliance calendar.",
      },
    ],
    approach: [
      { label: "Structure", detail: "Agree the entity type and shareholding with your advisers." },
      {
        label: "Prepare",
        detail: "Collect, notarise and legalise documents in the required format.",
      },
      { label: "File", detail: "Submit incorporation and registration filings in sequence." },
      {
        label: "Activate",
        detail: "Open accounts, bring in capital and set the compliance calendar.",
      },
    ],
    deliverables: [
      "Entity structure recommendation",
      "Document checklist tailored to your shareholders' countries",
      "Incorporated entity with core registrations",
      "First-year compliance calendar",
    ],
    whoFor: [
      {
        title: "Foreign companies opening a subsidiary",
        body: "You have decided on India and need the entity established efficiently.",
      },
      {
        title: "Groups adding a further Indian entity",
        body: "You already operate in India and need a new entity for a separate business line.",
      },
      {
        title: "Companies moving from an Employer of Record",
        body: "You hired through an EOR and are now ready for your own entity.",
      },
    ],
    faqs: [
      {
        id: "entry-structure",
        question: "Which entity type should we choose?",
        answer:
          "It depends on what the Indian operation will do. Common options for foreign companies include a wholly owned private limited company, a branch office, a liaison office, a project office and a limited liability partnership. Each has different permitted activities, approval routes and tax treatment. We set out the options against your plans so you can decide with your tax and legal advisers.",
      },
      {
        id: "entry-time",
        question: "How long does incorporation take?",
        answer:
          "It varies with the entity type, how quickly documents can be signed and legalised in your home country, and the authorities' processing times. We give you a timeline for your case at the start and update it as each step completes.",
      },
      {
        id: "entry-director",
        question: "Do we need a resident director?",
        answer:
          "Indian company law requires at least one director of a company to have stayed in India for a minimum period in the previous financial year. We explain the requirement and the options for meeting it.",
      },
      {
        id: "entry-sector",
        question: "Is our sector open to foreign investment?",
        answer:
          "Most sectors allow foreign investment without prior government approval, but some have limits, conditions or need approval. We check your activity against the current foreign investment policy at the start and involve specialists where needed.",
      },
    ],
    related: ["strategy-consulting", "compliance-and-company-secretarial", "accounting-and-tax"],
    seo: {
      title: "Company incorporation in India for foreign businesses",
      description:
        "Entity structuring, incorporation, tax registrations, foreign investment reporting and bank account set-up for foreign companies entering India.",
    },
  },
  {
    slug: "workspace-and-infrastructure",
    name: "Workspace and infrastructure",
    shortName: "Workspace",
    group: "setup",
    icon: "building",
    summary: "Office search, fit-out and managed workspace, from a few desks to a full campus.",
    hero: {
      eyebrow: "Workspace and infrastructure",
      title: "A place to work that fits the team you are building.",
      lead: "We find, negotiate and set up the right workspace, from flexible desks for a first team to a dedicated office ready for growth.",
    },
    overview: [
      "Your first office shapes how quickly you can hire and how your team works. The choice between flexible space, a managed office and a conventional lease involves trade-offs in cost, commitment and control.",
      "We help you decide what you need now and in two to three years, search the market in your chosen city, support lease negotiation, and manage fit-out and move-in so the team can start on day one.",
    ],
    capabilities: [
      {
        title: "Requirement planning",
        body: "Headcount phasing, space per person, security and connectivity needs, turned into a clear brief.",
      },
      {
        title: "Search and shortlisting",
        body: "Options across flexible, managed and leased space in your chosen micro-markets, with site visits.",
      },
      {
        title: "Commercial negotiation support",
        body: "Comparison of terms and support during negotiation, with lease review by legal advisers.",
      },
      {
        title: "Fit-out and set-up",
        body: "Design brief, vendor coordination, IT and network installation, furniture and access control.",
      },
      {
        title: "Facilities management",
        body: "Ongoing management of services, vendors and maintenance once the team has moved in.",
      },
    ],
    approach: [
      { label: "Brief", detail: "Agree headcount plans, budget and must-haves." },
      { label: "Search", detail: "Shortlist and visit options that meet the brief." },
      { label: "Secure", detail: "Negotiate terms and complete legal review." },
      { label: "Set up", detail: "Fit out, connect and hand over a working office." },
    ],
    deliverables: [
      "Workspace brief and budget",
      "Shortlist with comparison of terms",
      "Fit-out plan and vendor schedule",
      "Handover of a ready-to-use office",
    ],
    whoFor: [
      {
        title: "First India teams",
        body: "You need a credible base for your first hires without a long commitment.",
      },
      {
        title: "Growing operations",
        body: "You are outgrowing flexible space and ready for a dedicated office.",
      },
      {
        title: "Capability centres",
        body: "You need secure, purpose-built space for a larger technology or operations team.",
      },
    ],
    faqs: [
      {
        id: "workspace-flex",
        question: "Should we start in flexible space or take a lease?",
        answer:
          "Flexible space suits a first team while hiring plans are uncertain. A lease usually becomes better value once headcount is stable and you want control over layout and security. We compare both for your plans.",
      },
      {
        id: "workspace-entity",
        question: "Do we need an entity before taking space?",
        answer:
          "Most landlords and operators contract with an Indian entity, and your registered office address is needed for incorporation. If you are hiring through an Employer of Record first, there are interim options we can discuss.",
      },
      {
        id: "workspace-cities",
        question: "Which cities do you cover?",
        answer:
          "We support searches in India's main office markets. Tell us where you are considering and we will confirm how we can help.",
      },
    ],
    related: ["talent-and-hiring", "technology-services", "market-entry"],
    seo: {
      title: "Office space and workspace set-up in India",
      description:
        "Workspace planning, office search, lease negotiation support, fit-out and facilities management for companies setting up in India.",
    },
  },
  {
    slug: "talent-and-hiring",
    name: "Talent, hiring and Employer of Record",
    shortName: "Talent and EOR",
    group: "setup",
    icon: "users",
    summary: "Recruitment, Employer of Record, payroll and HR set-up to build your India team.",
    hero: {
      eyebrow: "Talent, hiring and Employer of Record",
      title: "Build your India team, with or without an entity.",
      lead: "We recruit the people you need and, if you are not ready to incorporate, employ them on your behalf through an Employer of Record arrangement.",
    },
    overview: [
      "Hiring well in India means understanding local salary structures, notice periods, statutory benefits and how candidates assess an employer they have not heard of.",
      "We combine recruitment with the employment set-up around it: contracts, payroll, benefits and HR policies that follow Indian employment law. If you start with an Employer of Record, we plan the later transfer of staff to your own entity.",
    ],
    capabilities: [
      {
        title: "Recruitment",
        body: "Role definition, market mapping, sourcing, assessment and offer management for individual hires and teams.",
      },
      {
        title: "Employer of Record",
        body: "Hire employees in India before you have an entity, through a local employer that handles contracts and payroll.",
      },
      {
        title: "Payroll and benefits",
        body: "Monthly payroll with statutory deductions and contributions, and benefits design.",
      },
      {
        title: "HR set-up",
        body: "Employment contracts, handbook, policies and the registrations an employer needs.",
      },
      {
        title: "Compensation benchmarking",
        body: "Salary and benefit ranges by role and city so your offers are competitive.",
      },
    ],
    approach: [
      { label: "Plan", detail: "Agree roles, phasing and the employment route." },
      { label: "Recruit", detail: "Source, assess and shortlist candidates." },
      { label: "Employ", detail: "Issue contracts through your entity or the EOR." },
      { label: "Support", detail: "Run payroll, benefits and HR from month one." },
    ],
    deliverables: [
      "Hiring plan with salary benchmarks",
      "Shortlists and offer support",
      "Compliant employment contracts and policies",
      "Running payroll and benefits",
    ],
    whoFor: [
      {
        title: "Companies testing India",
        body: "You want a small team quickly, before committing to an entity.",
      },
      {
        title: "New subsidiaries",
        body: "You have an entity and need to hire your founding team.",
      },
      {
        title: "Scaling teams",
        body: "You need repeatable hiring and HR operations as you grow.",
      },
    ],
    faqs: [
      {
        id: "talent-eor",
        question: "What is an Employer of Record?",
        answer:
          "An Employer of Record is a local company that formally employs staff on your behalf. It issues contracts, runs payroll and handles statutory contributions, while you direct the team's daily work. It lets you hire before setting up your own entity.",
      },
      {
        id: "talent-transfer",
        question: "Can staff move from the EOR to our entity later?",
        answer:
          "Yes. When your entity is ready, employees can transfer to it. We plan the transfer so that contracts, benefits and continuity of service are handled properly.",
      },
      {
        id: "talent-roles",
        question: "Which roles do you recruit for?",
        answer:
          "Leadership, technology, finance, operations and commercial roles are the most common. Tell us what you need and we will confirm whether we are the right partner for it.",
      },
      {
        id: "talent-law",
        question: "Which employment laws apply?",
        answer:
          "Indian employment law includes national labour codes and state-level rules, for example on working hours and leave. Requirements depend on your location and headcount. We build them into contracts and policies and keep them under review.",
      },
    ],
    related: [
      "workspace-and-infrastructure",
      "compliance-and-company-secretarial",
      "accounting-and-tax",
    ],
    seo: {
      title: "Hiring in India, Employer of Record and payroll",
      description:
        "Recruitment, Employer of Record, payroll, benefits and HR set-up for international companies building teams in India.",
    },
  },
  {
    slug: "technology-services",
    name: "Technology services",
    shortName: "Technology",
    group: "setup",
    icon: "cpu",
    summary: "IT infrastructure, business systems and security for a working India operation.",
    hero: {
      eyebrow: "Technology services",
      title: "Systems that work from the first day in the office.",
      lead: "We set up the infrastructure, business applications and security your India team needs, connected to your global systems.",
    },
    overview: [
      "A new India operation needs devices, networks, identity and access, and business applications that meet both your group standards and local requirements, such as e-invoicing and statutory reporting.",
      "We plan and deliver the technology set-up with your global IT team, then support it as the operation grows.",
    ],
    capabilities: [
      {
        title: "IT infrastructure",
        body: "Network, connectivity, devices and office technology, procured and configured locally.",
      },
      {
        title: "Business applications",
        body: "Accounting, payroll and ERP set-up for Indian requirements, integrated with group systems.",
      },
      {
        title: "Security and data protection",
        body: "Access controls, device management and the measures needed under India's data protection law.",
      },
      {
        title: "Managed IT support",
        body: "Helpdesk, vendor management and maintenance for your India team.",
      },
      {
        title: "Capability centre technology",
        body: "Infrastructure and tooling for larger engineering and operations centres.",
      },
    ],
    approach: [
      { label: "Assess", detail: "Map group standards and local requirements." },
      { label: "Design", detail: "Agree the architecture with your global IT team." },
      { label: "Deploy", detail: "Procure, configure and test before the team arrives." },
      { label: "Run", detail: "Provide ongoing support and improvements." },
    ],
    deliverables: [
      "Technology plan aligned to group standards",
      "Configured infrastructure and devices",
      "Business systems ready for Indian requirements",
      "Support model and documentation",
    ],
    whoFor: [
      {
        title: "New offices",
        body: "You need technology ready before your first hires start.",
      },
      {
        title: "Capability centres",
        body: "You need secure, scalable infrastructure for larger teams.",
      },
      {
        title: "Lean IT teams",
        body: "Your global IT team needs a dependable local partner.",
      },
    ],
    faqs: [
      {
        id: "tech-global",
        question: "Will you work with our global IT team?",
        answer:
          "Yes. We follow your group standards and agree the design with your IT team, so the India set-up fits your existing systems and policies.",
      },
      {
        id: "tech-dpdp",
        question: "How does India's data protection law affect our systems?",
        answer:
          "The Digital Personal Data Protection Act, 2023 and its rules set obligations on how personal data is collected, used, secured and retained. We build the technical measures into your set-up and work with your legal advisers on the wider compliance programme.",
      },
      {
        id: "tech-einvoice",
        question: "Can you set up e-invoicing?",
        answer:
          "Yes. Businesses above the relevant turnover threshold must issue GST e-invoices. We configure your accounting or ERP system to meet the requirement.",
      },
    ],
    related: ["workspace-and-infrastructure", "accounting-and-tax", "talent-and-hiring"],
    seo: {
      title: "IT set-up and technology services in India",
      description:
        "IT infrastructure, business applications, security and managed support for international companies operating in India.",
    },
  },
  {
    slug: "legal-and-ip",
    name: "Legal and intellectual property",
    shortName: "Legal and IP",
    group: "operate",
    icon: "scale",
    summary: "Legal services provided through [AFFILIATED LAW FIRM], with DXTR coordinating.",
    hero: {
      eyebrow: "Legal and intellectual property",
      title: "Legal and intellectual property services",
      lead: "Legal services are provided by [AFFILIATED LAW FIRM], an independent law firm. DXTR Solutions coordinates the work with the rest of your India set-up.",
    },
    overview: [
      "[LEGAL COPY: factual description of the practice areas, to be supplied by [AFFILIATED LAW FIRM] in line with the Bar Council of India Rules.]",
      "DXTR Solutions does not provide legal advice. Where your India set-up needs legal input, DXTR coordinates with [AFFILIATED LAW FIRM], which advises you directly under its own engagement terms.",
    ],
    capabilities: [
      { title: "Corporate and commercial", body: "[LEGAL COPY: practice area description]" },
      { title: "Employment", body: "[LEGAL COPY: practice area description]" },
      { title: "Intellectual property", body: "[LEGAL COPY: practice area description]" },
      { title: "Contracts", body: "[LEGAL COPY: practice area description]" },
      { title: "Data protection", body: "[LEGAL COPY: practice area description]" },
    ],
    approach: [
      {
        label: "Coordinate",
        detail: "DXTR identifies where legal input is needed in your set-up.",
      },
      { label: "Engage", detail: "You engage [AFFILIATED LAW FIRM] directly." },
      { label: "Advise", detail: "The law firm advises you under its own terms." },
      { label: "Implement", detail: "DXTR carries the outcome into the wider set-up." },
    ],
    deliverables: ["[LEGAL COPY: to be supplied by [AFFILIATED LAW FIRM]]"],
    whoFor: [],
    faqs: [
      {
        id: "legal-who",
        question: "Who provides the legal services?",
        answer:
          "Legal services are provided by [AFFILIATED LAW FIRM], an independent law firm. DXTR Solutions does not provide legal advice.",
      },
      {
        id: "legal-engage",
        question: "How is the law firm engaged?",
        answer:
          "You engage [AFFILIATED LAW FIRM] directly, under its own terms of engagement. [LEGAL COPY: confirm wording with the law firm.]",
      },
    ],
    related: ["market-entry", "compliance-and-company-secretarial", "talent-and-hiring"],
    regulated: {
      body: "Bar Council of India",
      deliveredBy: "[AFFILIATED LAW FIRM]",
      notice:
        "This page is for information only and is not legal advice or a solicitation. Legal services are provided by [AFFILIATED LAW FIRM], not by DXTR Solutions.",
    },
    seo: {
      title: "Legal and intellectual property services",
      description:
        "Information on legal and intellectual property services provided through [AFFILIATED LAW FIRM] for companies operating in India.",
    },
  },
  {
    slug: "accounting-and-tax",
    name: "Accounting, tax and bookkeeping",
    shortName: "Accounting and tax",
    group: "operate",
    icon: "calculator",
    summary:
      "Bookkeeping, payroll accounting and tax compliance, with reserved work by [PARTNER CA FIRM].",
    hero: {
      eyebrow: "Accounting, tax and bookkeeping",
      title: "Accounting and tax compliance for your India entity.",
      lead: "We keep your books and run the monthly finance cycle. Statutory audit, tax representation and certification are carried out by [PARTNER CA FIRM], a firm of chartered accountants.",
    },
    overview: [
      "An Indian entity has recurring finance obligations: monthly bookkeeping and payroll accounting, indirect tax returns, tax deducted at source, annual financial statements, statutory audit and income tax filing.",
      "DXTR runs the day-to-day finance operation and reporting to your group. Work that the law reserves for practising chartered accountants, such as statutory audit and certain certifications, is performed by [PARTNER CA FIRM] under its own engagement.",
    ],
    capabilities: [
      {
        title: "Bookkeeping and reporting",
        body: "Monthly accounts, reconciliations and management reporting in your group format.",
      },
      {
        title: "Indirect tax compliance",
        body: "Preparation of GST returns and reconciliations. [REVIEW: confirm scope with [PARTNER CA FIRM]]",
      },
      {
        title: "Tax deducted at source",
        body: "Calculation, payment and return preparation for TDS. [REVIEW: confirm scope with [PARTNER CA FIRM]]",
      },
      {
        title: "Payroll accounting",
        body: "Payroll journals, statutory contributions and reconciliations.",
      },
      {
        title: "Audit and tax filings",
        body: "Statutory audit, tax audit and income tax filings, carried out by [PARTNER CA FIRM].",
      },
    ],
    approach: [
      { label: "Onboard", detail: "Set up the chart of accounts and reporting format." },
      { label: "Run", detail: "Close the books and prepare returns every month." },
      { label: "Report", detail: "Provide management and group reporting." },
      { label: "Year end", detail: "Prepare for audit and annual filings with [PARTNER CA FIRM]." },
    ],
    deliverables: [
      "Monthly accounts and management reports",
      "Tax and payroll compliance calendar",
      "Year-end financial statements for audit",
    ],
    whoFor: [
      {
        title: "New Indian entities",
        body: "You need a finance function from the first month of operation.",
      },
      {
        title: "Subsidiaries of foreign groups",
        body: "You need local compliance and reporting in your group's format.",
      },
    ],
    faqs: [
      {
        id: "acct-who",
        question: "Who signs the audit and certifications?",
        answer:
          "Statutory audit and certifications reserved by law for practising chartered accountants are carried out by [PARTNER CA FIRM], which is independent of DXTR Solutions.",
      },
      {
        id: "acct-group",
        question: "Can you report in our group format and currency?",
        answer:
          "Yes. We maintain the Indian statutory books and produce management reports in the format and currency your group uses.",
      },
      {
        id: "acct-year",
        question: "What is India's financial year?",
        answer:
          "For most companies the financial year runs from 1 April to 31 March. Groups with a different year end usually report to the group on their own calendar while filing in India on the Indian financial year.",
      },
    ],
    related: ["compliance-and-company-secretarial", "market-entry", "talent-and-hiring"],
    regulated: {
      body: "Institute of Chartered Accountants of India (ICAI)",
      deliveredBy: "[PARTNER CA FIRM]",
      notice:
        "Statutory audit, tax representation and certification services are carried out by [PARTNER CA FIRM], a firm of chartered accountants independent of DXTR Solutions.",
    },
    seo: {
      title: "Accounting, bookkeeping and tax compliance in India",
      description:
        "Bookkeeping, payroll accounting, GST and TDS compliance and group reporting for Indian entities, with audit by [PARTNER CA FIRM].",
    },
  },
  {
    slug: "compliance-and-company-secretarial",
    name: "Compliance and company secretarial",
    shortName: "Compliance",
    group: "operate",
    icon: "shield",
    summary:
      "Corporate filings, board governance and regulatory compliance, with reserved work by [PARTNER CS FIRM].",
    hero: {
      eyebrow: "Compliance and company secretarial",
      title: "Stay compliant without watching every deadline yourself.",
      lead: "We maintain your compliance calendar, prepare filings and support board governance. Certifications reserved for practising company secretaries are carried out by [PARTNER CS FIRM].",
    },
    overview: [
      "An Indian company has annual and event-based obligations under company law, foreign exchange regulations and other statutes. Missed deadlines lead to penalties and can complicate future approvals.",
      "We track every obligation, prepare the documents, and coordinate signatures and filings. Work reserved for practising company secretaries is performed by [PARTNER CS FIRM] under its own engagement.",
    ],
    capabilities: [
      {
        title: "Compliance calendar",
        body: "A single calendar of statutory obligations, with reminders and status reporting.",
      },
      {
        title: "Annual corporate filings",
        body: "Preparation of annual returns and financial statement filings.",
      },
      {
        title: "Board and shareholder governance",
        body: "Meeting notices, minutes, resolutions and statutory registers.",
      },
      {
        title: "Foreign exchange compliance",
        body: "Coordination of the reporting required for foreign investment and cross-border transactions.",
      },
      {
        title: "Event-based changes",
        body: "Changes to directors, share capital, registered office and other corporate events.",
      },
    ],
    approach: [
      { label: "Review", detail: "Check current status and close any gaps." },
      { label: "Calendar", detail: "Set up a calendar of every obligation." },
      { label: "Deliver", detail: "Prepare documents and coordinate filings." },
      { label: "Report", detail: "Give you a clear status view each month." },
    ],
    deliverables: [
      "Compliance health check",
      "Statutory compliance calendar",
      "Maintained registers and minutes",
      "Monthly compliance status report",
    ],
    whoFor: [
      {
        title: "Subsidiaries of foreign groups",
        body: "Your head office needs confidence that local obligations are met.",
      },
      {
        title: "Companies with gaps",
        body: "You have inherited missed filings and need them put right.",
      },
    ],
    faqs: [
      {
        id: "cs-who",
        question: "Who certifies filings that need a practising company secretary?",
        answer:
          "Certifications and secretarial audits reserved by law for practising company secretaries are carried out by [PARTNER CS FIRM], which is independent of DXTR Solutions.",
      },
      {
        id: "cs-gaps",
        question: "Can you help if filings have been missed?",
        answer:
          "Yes. We review the company's filing history, identify gaps and plan how to bring the company up to date, including any condonation or compounding steps that may be needed with professional advice.",
      },
    ],
    related: ["accounting-and-tax", "market-entry", "legal-and-ip"],
    regulated: {
      body: "Institute of Company Secretaries of India (ICSI)",
      deliveredBy: "[PARTNER CS FIRM]",
      notice:
        "Certifications and secretarial audits are carried out by [PARTNER CS FIRM], a firm of practising company secretaries independent of DXTR Solutions.",
    },
    seo: {
      title: "Company secretarial and compliance services in India",
      description:
        "Compliance calendars, annual filings, board governance and foreign exchange compliance for Indian subsidiaries of foreign companies.",
    },
  },
];

export const serviceOrder: ServiceGroup[] = ["enter", "setup", "operate"];

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

export function servicesByGroup(group: ServiceGroup): Service[] {
  return services.filter((s) => s.group === group);
}

export const servicesHub = {
  seo: {
    title: "Services",
    description:
      "Eight connected services covering strategy, market entry, workspace, hiring, technology, legal, accounting and compliance for companies in India.",
  },
  hero: {
    eyebrow: "Services",
    title: "Eight services. One team accountable for all of them.",
    lead: "Each service stands on its own. Together they cover everything from the first decision about India to running a compliant operation year after year.",
  },
  regulatedNote:
    "Legal, statutory audit and certain company secretarial services are reserved by Indian law for licensed professionals. These are provided by independent partner firms, named on each page.",
};
