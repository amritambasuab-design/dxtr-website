/** Copy and options for the enquiry, consultation and newsletter forms. */

export const serviceOptions = [
  { value: "market-entry", label: "Market entry and incorporation" },
  { value: "workspace", label: "Workspace and office setup" },
  { value: "talent", label: "Talent, hiring and Employer of Record" },
  { value: "strategy", label: "Strategy consulting" },
  { value: "technology", label: "Technology services" },
  { value: "legal-ip", label: "Legal and intellectual property" },
  { value: "accounting-tax", label: "Accounting, tax and bookkeeping" },
  { value: "compliance", label: "Compliance and company secretarial" },
] as const;

export const timelineOptions = [
  { value: "0-3", label: "Within 3 months" },
  { value: "3-6", label: "3 to 6 months" },
  { value: "6-12", label: "6 to 12 months" },
  { value: "12+", label: "More than 12 months" },
  { value: "exploring", label: "Exploring options" },
] as const;

/** Priority markets first, then others alphabetically. "Other" lets anyone through. */
export const countryOptions = [
  "United States",
  "United Kingdom",
  "Germany",
  "France",
  "Netherlands",
  "United Arab Emirates",
  "Saudi Arabia",
  "Japan",
  "Singapore",
  "Australia",
  "Austria",
  "Bahrain",
  "Belgium",
  "Canada",
  "China",
  "Denmark",
  "Finland",
  "Hong Kong",
  "India",
  "Ireland",
  "Israel",
  "Italy",
  "Kuwait",
  "Luxembourg",
  "Malaysia",
  "New Zealand",
  "Norway",
  "Oman",
  "Poland",
  "Portugal",
  "Qatar",
  "South Africa",
  "South Korea",
  "Spain",
  "Sweden",
  "Switzerland",
  "Taiwan",
  "Other",
] as const;

/**
 * Consent wording is stored with every submission, with this version, so the
 * client can show what each person agreed to. Bump the version whenever the
 * wording or the Privacy Policy changes.
 */
export const consent = {
  version: "2026-12-draft-1",
  enquiry:
    "I agree to DXTR Solutions processing the details in this form to respond to my enquiry, as described in the Privacy Policy.",
  newsletter:
    "I agree to receive the DXTR Solutions newsletter by email. I can unsubscribe at any time.",
} as const;

export const formMessages = {
  required: "This field is required.",
  name: "Enter your full name.",
  email: "Enter a valid email address, like name@company.com.",
  company: "Enter your company name.",
  country: "Select your country.",
  services: "Select at least one service.",
  timeline: "Select a timeline.",
  messageMax: "Keep your message under 3,000 characters.",
  consent: "Please confirm you agree so we can respond.",
  newsletterConsent: "Please confirm you want to receive the newsletter.",
  rateLimited: "Too many attempts. Please wait a minute and try again.",
  successTitle: "Thank you. Your enquiry has been sent.",
  successBody: "A member of the DXTR team will reply within [RESPONSE TIME].",
  errorTitle: "Your enquiry could not be sent.",
  errorBody: "Please try again, or email us at [CONTACT EMAIL].",
  newsletterSuccess: "Thank you. You are subscribed.",
  newsletterError: "We could not subscribe you just now. Please try again later.",
} as const;

/** Service page slug (as used in links like /book-a-consultation?services=...) to form option value. */
export const serviceSlugToOption: Record<string, (typeof serviceOptions)[number]["value"]> = {
  "strategy-consulting": "strategy",
  "market-entry": "market-entry",
  "workspace-and-infrastructure": "workspace",
  "talent-and-hiring": "talent",
  "technology-services": "technology",
  "legal-and-ip": "legal-ip",
  "accounting-and-tax": "accounting-tax",
  "compliance-and-company-secretarial": "compliance",
};
