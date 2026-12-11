import { ImageResponse } from "next/og";
import { palette } from "@/lib/design/tokens";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Interim app icon, drawn from the same mark as icon.svg. */
export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: palette.ink[950],
      }}
    >
      <div
        style={{
          width: 112,
          height: 112,
          borderRadius: 56,
          border: `8px solid ${palette.stone.paper}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div style={{ width: 44, height: 44, borderRadius: 22, background: palette.amber[500] }} />
      </div>
    </div>,
    size,
  );
}
