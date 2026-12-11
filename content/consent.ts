/**
 * Cookie consent copy. Written to meet the DPDP Act 2023 / DPDP Rules 2025
 * expectations of a clear, itemised notice with withdrawal as easy as consent.
 * [REVIEW: privacy counsel to confirm wording before launch]
 */
export const consentCopy = {
  version: "2026-12-draft-1",
  banner: {
    title: "Cookies on this website",
    body: "We use strictly necessary cookies to run this website. With your permission, we would also like to use analytics cookies (Google Analytics) to understand how the site is used and improve it. You can change your choice at any time from Cookie settings in the footer.",
    policyLink: { label: "Read our cookie policy", href: "/cookies" },
    acceptAll: "Accept analytics",
    rejectAll: "Reject analytics",
    preferences: "Choose cookies",
  },
  dialog: {
    title: "Cookie settings",
    intro:
      "Choose which cookies we may use. Strictly necessary cookies are always on because the site does not work without them.",
    categories: [
      {
        id: "necessary",
        title: "Strictly necessary",
        body: "Remember your cookie choice and keep the site secure. These do not track you across other websites.",
        locked: true,
        lockedLabel: "Always on",
      },
      {
        id: "analytics",
        title: "Analytics",
        body: "Google Analytics counts visits and shows which pages are used, so we can improve the site. Data is processed by Google. These cookies are set only if you allow them.",
        locked: false,
        lockedLabel: "",
      },
    ],
    save: "Save my choices",
    acceptAll: "Accept analytics",
    rejectAll: "Reject analytics",
    close: "Close cookie settings",
    on: "On",
    off: "Off",
  },
  saved: "Your cookie choices have been saved.",
} as const;
