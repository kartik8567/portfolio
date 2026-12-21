import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "Kartik Kuhar, full-stack developer in New Delhi";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "80px",
          background: "#0c0c0e",
          color: "#ececef",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 72, fontWeight: 700, letterSpacing: "-0.02em" }}>Kartik Kuhar</div>
          <div style={{ fontSize: 36, color: "#a1a1aa", marginTop: 16 }}>Full-stack developer in New Delhi</div>
        </div>
        <div style={{ fontSize: 30, color: "#a1a1aa", lineHeight: 1.4, maxWidth: 980 }}>
          Backend services and internal tools in Node.js, PostgreSQL, React and the Claude API.
        </div>
      </div>
    ),
    size,
  );
}
