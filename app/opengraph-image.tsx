import { ImageResponse } from "next/og";
import { person } from "@/lib/data";

export const alt = `${person.name} — ${person.jobTitle}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{
      width: "100%",
      height: "100%",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      padding: "72px",
      color: "#191918",
      background: "#fcfbf8",
      fontFamily: "sans-serif",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: "14px", color: "#c44413", fontSize: 22 }}>
        <div style={{ width: 12, height: 12, borderRadius: 12, background: "#ff622e" }} />
        PORTFOLIO / SOFTWARE + AI
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
        <div style={{ fontSize: 64, fontWeight: 700, letterSpacing: "-3px" }}>{person.name}</div>
        <div style={{ color: "#575954", fontSize: 34 }}>{person.jobTitle}</div>
        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginTop: 16, color: "#c44413", fontSize: 24 }}>
          Python backends · Evaluated LLM systems
        </div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", color: "#575954", fontSize: 20 }}>
        <span>Software Engineer at Wipro · Hyderabad</span>
        <span>yogeswar-reddy01</span>
      </div>
    </div>,
    size,
  );
}
