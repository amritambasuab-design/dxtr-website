import { ImageResponse } from "next/og";
import { site } from "@/content/site";
import { palette } from "@/lib/design/tokens";

export const alt = `${site.name}: ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Default social sharing image for every page without its own. */
export default function OpengraphImage() {
  const accent = site.accent === "teal" ? palette.teal[400] : palette.amber[500];
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 80,
        background: palette.ink[950],
        color: palette.stone.paper,
      }}
    >
      <div
        style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 34, letterSpacing: 6 }}
      >
        <div
          style={{
            width: 44,
            height: 44,
            borderRadius: 22,
            border: `3px solid ${palette.stone.paper}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div style={{ width: 16, height: 16, borderRadius: 8, background: accent }} />
        </div>
        DXTR SOLUTIONS
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
        <div style={{ fontSize: 76, lineHeight: 1.05, maxWidth: 960 }}>{site.tagline}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 220, height: 3, background: accent }} />
          <div style={{ width: 14, height: 14, borderRadius: 7, background: accent }} />
          <div style={{ fontSize: 28, color: palette.ink[300] }}>Enter · Set up · Operate</div>
        </div>
      </div>
    </div>,
    size,
  );
}
