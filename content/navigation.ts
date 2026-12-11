/** Site navigation, footer and global UI copy. */

export type NavLink = { label: string; href: string; description?: string };

export const primaryCta: NavLink = { label: "Book a consultation", href: "/book-a-consultation" };

export const mainNav: (NavLink & { mega?: "services" })[] = [
  { label: "Services", href: "/services", mega: "services" },
  { label: "India Entry Journey", href: "/india-entry-journey" },
  { label: "Who we serve", href: "/who-we-serve" },
  { label: "Insights", href: "/insights" },
  { label: "About", href: "/about" },
  { label: "Careers", href: "/careers" },
];

/** Routes whose first section is dark, so the header starts in dark tone. */
export const darkHeroRoutes = ["/", "/india-entry-journey"];

export const megaMenu = {
  intro: {
    title: "One partner, eight services",
    body: "Everything an international company needs to enter, set up and operate in India.",
    link: { label: "See all services", href: "/services" },
    journey: { label: "Follow the India Entry Journey", href: "/india-entry-journey" },
  },
};

export const footer = {
  blurb:
    "DXTR Solutions helps international companies enter, set up and operate in India, from the first decision to day-to-day operations.",
  columns: [
    {
      title: "Company",
      links: [
        { label: "About", href: "/about" },
        { label: "Who we serve", href: "/who-we-serve" },
        { label: "India Entry Journey", href: "/india-entry-journey" },
        { label: "Insights", href: "/insights" },
        { label: "Careers", href: "/careers" },
        { label: "Contact", href: "/contact" },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Privacy notice", href: "/privacy" },
        { label: "Cookie policy", href: "/cookies" },
        { label: "Terms of use", href: "/terms" },
        { label: "Disclaimer", href: "/disclaimer" },
        { label: "Accessibility", href: "/accessibility" },
      ],
    },
  ],
  newsletter: {
    title: "The DXTR briefing",
    body: "Occasional notes on entering and operating in India. No more than once a month.",
    emailLabel: "Email address",
    submit: "Subscribe",
  },
  contact: {
    email: "[CONTACT EMAIL]",
    phone: "[CONTACT PHONE]",
  },
  social: [{ label: "LinkedIn", href: "[LINKEDIN URL]" }],
  legalLine: "[REGISTERED COMPANY NAME], [CIN], registered office: [REGISTERED ADDRESS].",
  cookieSettings: "Cookie settings",
  rights: "All rights reserved.",
};

export const headerCopy = {
  openMenu: "Open menu",
  closeMenu: "Close menu",
  mainNavLabel: "Main",
  mobileNavLabel: "Mobile",
  homeLabel: "DXTR Solutions home",
};
