/**
 * Legal page templates. These are drafting templates only: every page must be
 * reviewed and approved by qualified Indian counsel before launch. Text in
 * [SQUARE BRACKETS] is a placeholder listed in PLACEHOLDERS.md.
 */

export type LegalSection = {
  id: string;
  heading: string;
  body?: string[];
  list?: string[];
  table?: { head: string[]; rows: string[][] };
};

export type LegalDoc = {
  slug: "privacy" | "cookies" | "terms" | "disclaimer" | "accessibility";
  title: string;
  description: string;
  updated: string;
  reviewNote: string;
  intro: string[];
  sections: LegalSection[];
};

const reviewNote =
  "[LEGAL REVIEW: template text. To be reviewed and approved by Indian counsel before publication.]";

export const privacy: LegalDoc = {
  slug: "privacy",
  title: "Privacy notice",
  description:
    "How DXTR Solutions collects, uses and protects personal data under the Digital Personal Data Protection Act, 2023.",
  updated: "[EFFECTIVE DATE]",
  reviewNote,
  intro: [
    "This notice explains how [REGISTERED COMPANY NAME] (“DXTR Solutions”, “we”, “us”) processes your personal data when you use this website or contact us. We act as a Data Fiduciary under the Digital Personal Data Protection Act, 2023 (the “DPDP Act”) and the Digital Personal Data Protection Rules, 2025.",
  ],
  sections: [
    {
      id: "data-we-collect",
      heading: "Personal data we collect",
      list: [
        "Details you give us in a form: name, work email, company, country, services of interest, timeline and your message.",
        "Newsletter sign-up: your email address and the date and wording of your consent.",
        "Job applications sent to us: the information in your CV and covering note.",
        "Technical data needed to run the site securely, such as IP address in server logs.",
        "Analytics data, only if you allow analytics cookies. See the Cookie policy.",
      ],
    },
    {
      id: "purposes",
      heading: "Why we use it",
      body: [
        "We process personal data only for the specific purposes stated when we collect it, and on the basis of your consent unless a legitimate use under section 7 of the DPDP Act applies.",
      ],
      list: [
        "To reply to your enquiry or consultation request.",
        "To send the newsletter you asked for.",
        "To assess job applications.",
        "To keep the website secure and prevent misuse.",
        "To understand how the site is used, if you allow analytics cookies.",
      ],
    },
    {
      id: "consent",
      heading: "Your consent and withdrawing it",
      body: [
        "Where we rely on consent, we record the wording you agreed to, its version and the date. You can withdraw consent at any time, as easily as you gave it: use the unsubscribe link in any newsletter, change your choice in Cookie settings, or write to the Grievance Officer below. Withdrawal does not affect processing that took place before it.",
        "[REVIEW: confirm whether a registered Consent Manager will be used, and if so name it here.]",
      ],
    },
    {
      id: "sharing",
      heading: "Who we share it with",
      body: [
        "We use service providers (Data Processors) who process data on our instructions under contract, including:",
      ],
      list: [
        "Wix.com Ltd, which hosts our forms, contacts and content.",
        "[HOSTING PROVIDER], which hosts the website.",
        "[EMAIL PROVIDER], which sends notification and newsletter emails.",
        "Google LLC (Google Analytics), only if you allow analytics cookies.",
        "Affiliated professional firms, only where your enquiry concerns legal, accounting or company secretarial services and you ask us to involve them.",
      ],
    },
    {
      id: "transfers",
      heading: "Transfers outside India",
      body: [
        "Some providers process data outside India. We transfer personal data only to countries not restricted by the Central Government under section 16 of the DPDP Act. [REVIEW: list countries of processing.]",
      ],
    },
    {
      id: "retention",
      heading: "How long we keep it",
      body: [
        "We keep personal data only for as long as the purpose requires, then erase it unless the law requires us to keep it longer. [REVIEW: set retention periods, e.g. enquiries [PERIOD], newsletter until withdrawal, applications [PERIOD].]",
      ],
    },
    {
      id: "rights",
      heading: "Your rights",
      body: ["As a Data Principal you have the right to:"],
      list: [
        "obtain a summary of the personal data we hold about you and how it is processed;",
        "have inaccurate or incomplete data corrected, completed or updated;",
        "have your data erased when it is no longer needed for the purpose, unless the law requires us to keep it;",
        "have a grievance addressed by us; and",
        "nominate another person to exercise your rights in the event of your death or incapacity.",
      ],
    },
    {
      id: "children",
      heading: "Children",
      body: [
        "This website is intended for business users. We do not knowingly collect personal data of children (persons under 18) and do not track or target advertising at them.",
      ],
    },
    {
      id: "security",
      heading: "Security and breaches",
      body: [
        "We use reasonable security safeguards, including encryption in transit, access controls and logging. If a personal data breach occurs, we will inform affected people and the Data Protection Board of India as the DPDP Rules require.",
      ],
    },
    {
      id: "grievance",
      heading: "Grievance Officer and complaints",
      body: [
        "Grievance Officer: [GRIEVANCE OFFICER NAME], [GRIEVANCE OFFICER EMAIL], [REGISTERED ADDRESS]. We will respond within [RESPONSE PERIOD, no longer than the period set by the DPDP Rules].",
        "If you are not satisfied with our response, you may complain to the Data Protection Board of India.",
      ],
    },
    {
      id: "changes",
      heading: "Changes to this notice",
      body: [
        "We will post any changes here with a new effective date. Where a change affects processing based on your consent, we will ask for your consent again.",
      ],
    },
  ],
};

export const cookies: LegalDoc = {
  slug: "cookies",
  title: "Cookie policy",
  description: "Which cookies this website uses, why, and how to change your choice.",
  updated: "[EFFECTIVE DATE]",
  reviewNote,
  intro: [
    "Cookies are small files stored by your browser. We use the minimum needed to run this site. Analytics cookies are set only if you allow them, and you can change your choice at any time.",
  ],
  sections: [
    {
      id: "list",
      heading: "Cookies we use",
      table: {
        head: ["Name", "Category", "Purpose", "Duration"],
        rows: [
          [
            "dxtr_consent",
            "Strictly necessary",
            "Remembers your cookie choice and its version.",
            "180 days",
          ],
          ["_ga", "Analytics (optional)", "Google Analytics: distinguishes visitors.", "2 years"],
          ["_ga_<ID>", "Analytics (optional)", "Google Analytics: keeps session state.", "2 years"],
        ],
      },
    },
    {
      id: "choices",
      heading: "Changing your choice",
      body: [
        "Use the Cookie settings button below or in the footer. If you reject or withdraw consent for analytics, we stop loading Google Analytics and delete its cookies set on this domain. You can also delete cookies in your browser settings.",
      ],
    },
    {
      id: "third-party",
      heading: "Embedded content",
      body: [
        "Some pages may embed videos from YouTube or Vimeo. These services may set their own cookies when you play a video. [REVIEW: confirm whether embedded media is used and switch to privacy-enhanced embeds.]",
      ],
    },
  ],
};

export const terms: LegalDoc = {
  slug: "terms",
  title: "Website terms of use",
  description: "Terms that apply to your use of the DXTR Solutions website.",
  updated: "[EFFECTIVE DATE]",
  reviewNote,
  intro: [
    "These terms apply to your use of this website, operated by [REGISTERED COMPANY NAME], [CIN], registered office [REGISTERED ADDRESS]. By using the site you accept them.",
  ],
  sections: [
    {
      id: "information",
      heading: "Information on this site",
      body: [
        "Content is general information about our services and topics of interest. It is not professional advice and does not create a client relationship. Engagements are governed only by a signed engagement letter.",
      ],
    },
    {
      id: "ip",
      heading: "Intellectual property",
      body: [
        "Content on this site belongs to DXTR Solutions or its licensors. You may view and share pages for personal or internal business use, with attribution. Any other use needs our written permission.",
      ],
    },
    {
      id: "use",
      heading: "Acceptable use",
      list: [
        "Do not attempt to gain unauthorised access to the site or its systems.",
        "Do not submit false information or other people’s personal data without permission.",
        "Do not use automated tools to submit forms or scrape content.",
      ],
    },
    {
      id: "links",
      heading: "Links to other websites",
      body: ["We are not responsible for the content or privacy practices of websites we link to."],
    },
    {
      id: "liability",
      heading: "Liability",
      body: [
        "To the extent permitted by law, we are not liable for loss arising from reliance on information on this site. Nothing in these terms limits liability that cannot be limited by law.",
      ],
    },
    {
      id: "law",
      heading: "Governing law",
      body: [
        "These terms are governed by the laws of India. The courts at [CITY] have exclusive jurisdiction. [REVIEW: confirm jurisdiction.]",
      ],
    },
  ],
};

export const disclaimer: LegalDoc = {
  slug: "disclaimer",
  title: "Disclaimer",
  description:
    "Important information about professional services, regulated work and the content of this website.",
  updated: "[EFFECTIVE DATE]",
  reviewNote,
  intro: ["Please read this disclaimer before relying on anything on this website."],
  sections: [
    {
      id: "legal-services",
      heading: "Legal services and the Bar Council of India rules",
      body: [
        "DXTR Solutions is not a law firm and does not provide legal services. Legal and intellectual property services referred to on this website are provided by [AFFILIATED LAW FIRM], an independent firm of advocates enrolled in India.",
        "The Bar Council of India does not permit advocates to solicit work or advertise. Information about legal services on this website is provided only at the request of the user, for informational purposes. It is not an advertisement, solicitation or invitation, and does not create an advocate–client relationship. By accessing the legal services pages, you acknowledge that you are seeking this information of your own accord.",
        "[REVIEW: [AFFILIATED LAW FIRM] to confirm this wording and whether a click-through acknowledgement is needed before the Legal and IP page is shown.]",
      ],
    },
    {
      id: "accounting",
      heading: "Accounting, tax and company secretarial services",
      body: [
        "Services that the law reserves for members of the Institute of Chartered Accountants of India (ICAI) are delivered by [PARTNER CA FIRM]. Services reserved for members of the Institute of Company Secretaries of India (ICSI) are delivered by [PARTNER CS FIRM]. Information about these services is factual and is not an advertisement by any member of those Institutes.",
        "[REVIEW: [PARTNER CA FIRM] and [PARTNER CS FIRM] to confirm compliance with ICAI and ICSI guidelines on publicity.]",
      ],
    },
    {
      id: "no-advice",
      heading: "No professional advice",
      body: [
        "Articles and pages on this site are general information, may not reflect recent changes in law, and are not advice for any specific situation. Take professional advice before acting.",
      ],
    },
    {
      id: "no-guarantee",
      heading: "No guarantee of outcomes",
      body: [
        "Timelines and outcomes depend on regulators, third parties and the facts of each case. We do not guarantee approvals, registrations or results.",
      ],
    },
  ],
};

export const accessibility: LegalDoc = {
  slug: "accessibility",
  title: "Accessibility statement",
  description: "Our commitment to an accessible website, and how to report a problem.",
  updated: "[EFFECTIVE DATE]",
  reviewNote: "[REVIEW: update after an independent accessibility audit.]",
  intro: [
    "We want everyone to be able to use this website. It is designed to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA.",
  ],
  sections: [
    {
      id: "measures",
      heading: "What we do",
      list: [
        "Text and controls meet AA colour contrast.",
        "Every page works with a keyboard alone, with a visible focus indicator and a skip link.",
        "Pages use headings, landmarks and labels that screen readers can navigate.",
        "Animation is reduced or removed if your device asks for reduced motion.",
        "Pages reflow without horizontal scrolling down to 320 CSS pixels wide.",
      ],
    },
    {
      id: "known-issues",
      heading: "Known limitations",
      body: [
        "Blog articles are written in the Wix editor; images in older articles may lack text alternatives. [REVIEW: list issues found in the audit.]",
      ],
    },
    {
      id: "feedback",
      heading: "Report a problem",
      body: [
        "If you find a barrier, email [CONTACT EMAIL] with the page address and a description. We aim to reply within [RESPONSE TIME].",
      ],
    },
  ],
};

export const legalDocs = { privacy, cookies, terms, disclaimer, accessibility };
