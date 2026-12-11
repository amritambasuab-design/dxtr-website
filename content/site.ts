import type { AccentName } from "@/lib/design/tokens";

const accentEnv = process.env.NEXT_PUBLIC_ACCENT;

export const site = {
  name: "DXTR Solutions",
  shortName: "DXTR",
  tagline: "One partner for your entire India journey.",
  description:
    "DXTR Solutions helps international companies enter, set up and operate in India, from the first decision to day-to-day operations.",
  locale: "en-GB",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  accent: (accentEnv === "teal" ? "teal" : "amber") as AccentName,
  ui: {
    skipLink: "Skip to main content",
  },
} as const;
