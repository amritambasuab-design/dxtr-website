/**
 * Primitive colour palette: the single source of truth.
 * These are emitted as CSS custom properties (see paletteCss) and mapped to
 * semantic tokens in app/globals.css. Components use semantic tokens only.
 */
export const palette = {
  ink: {
    950: "#0a1224",
    900: "#0f1a33",
    800: "#18274a",
    700: "#26375e",
    600: "#3d4f78",
    500: "#5b6b91",
    300: "#a3adc4",
    100: "#e3e7f0",
  },
  stone: {
    paper: "#faf8f4",
    50: "#f4f1eb",
    100: "#ebe6dc",
    200: "#ddd5c7",
    300: "#c4baa8",
    500: "#7d7466",
    600: "#625a4e",
    700: "#4a443b",
  },
  amber: {
    100: "#f8e7c8",
    300: "#f2c374",
    400: "#eaa947",
    500: "#e0922a",
    700: "#9a5a0b",
  },
  teal: {
    100: "#d3efec",
    300: "#6fd1c8",
    400: "#3cb5ab",
    600: "#0b7a74",
    700: "#085f5a",
  },
  feedback: {
    error: "#b3261e",
    errorDark: "#f2b8b5",
    success: "#1e6b3a",
    successDark: "#9fd8b0",
  },
} as const;

export type AccentName = "amber" | "teal";

export const accents: Record<AccentName, { label: string; description: string }> = {
  amber: {
    label: "Option A: Saffron amber",
    description:
      "A warm amber that nods to India without becoming a flag colour. Reads as optimistic and grounded against midnight navy.",
  },
  teal: {
    label: "Option B: Deep teal",
    description:
      "A sharp, cool teal. Feels precise and international, and stays calm next to the navy anchor.",
  },
};

/** Flattens the palette to `--ink-950: #0a1224;` style declarations. */
export function paletteCss(): string {
  const lines: string[] = [];
  for (const [group, shades] of Object.entries(palette)) {
    for (const [shade, hex] of Object.entries(shades)) {
      lines.push(`--${group}-${shade}:${hex};`);
    }
  }
  return `:root{${lines.join("")}}`;
}
