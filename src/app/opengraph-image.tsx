import { ImageResponse } from "next/og";

export const alt = "VantaWrite — AI-assisted writing revision";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px",
        background: "#31153f",
        color: "#ffffff",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <svg width="88" height="88" viewBox="0 0 36 36" fill="#ffac99">
          <path d="M1 6h9l7 16-4 9zM15 31L25 6h10L21 31zM15 6h7l-3.5 9z" />
        </svg>
        <div
          style={{
            display: "flex",
            fontSize: 32,
            fontWeight: 700,
            letterSpacing: 1,
            color: "#ffffff",
          }}
        >
          VantaWrite
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div
          style={{
            display: "flex",
            fontSize: 72,
            fontWeight: 700,
            lineHeight: 1.05,
            color: "#ffffff",
          }}
        >
          AI-assisted writing revision
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 28,
            lineHeight: 1.4,
            color: "#faf6fb",
            maxWidth: 900,
          }}
        >
          Rewrite drafts for clarity, tone, and readability.
        </div>
      </div>
    </div>,
    size,
  );
}
