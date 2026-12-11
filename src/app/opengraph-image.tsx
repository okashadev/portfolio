import { ImageResponse } from "next/og";
import { person } from "@/lib/site";

export const alt = `${person.name} — ${person.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#ece8df",
          color: "#131311",
          padding: 64,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, letterSpacing: 3, textTransform: "uppercase" }}>
          <span>Portfolio</span>
          <span style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ width: 14, height: 14, borderRadius: 14, background: "#e6522c" }} />
            Open to roles
          </span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 190, lineHeight: 0.9, letterSpacing: -8, fontWeight: 700 }}>Okasha</div>
          <div style={{ fontSize: 190, lineHeight: 0.9, letterSpacing: -8, fontWeight: 700, color: "#e6522c" }}>Hashim</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 30 }}>
          <span>Full-Stack Web Developer</span>
          <span>Laravel · Node.js · Express · Next.js · React</span>
        </div>
      </div>
    ),
    size,
  );
}
