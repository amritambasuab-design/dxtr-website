import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";

// next/font downloads these at build time and serves them from our own origin.

export const fontDisplay = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

export const fontSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

export const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
  preload: false,
});

export const fontVariables = [fontDisplay.variable, fontSans.variable, fontMono.variable].join(" ");
