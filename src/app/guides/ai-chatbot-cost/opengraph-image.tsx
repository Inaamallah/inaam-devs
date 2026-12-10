import { ImageResponse } from "next/og";
import { logoDataUri } from "@/components/brand/Logo";
import { chatbotCostGuide as g } from "@/content/guides/ai-chatbot-cost";
import { site } from "@/content/site";

export const alt = g.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#0e0f12", color: "#edebe5", padding: 64, fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 26 }}>
          <img src={logoDataUri("signal")} width={48} height={48} alt="" />
          <span style={{ fontWeight: 700 }}>{site.brand}</span>
          <span style={{ color: "#a4a29b" }}>· Guide</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <span style={{ fontSize: 26, color: "#c8f03c" }}>Prices checked December 2026</span>
          <span style={{ fontSize: 76, lineHeight: 1.02, letterSpacing: -2, maxWidth: 1000 }}>{g.title}</span>
        </div>
        <div style={{ display: "flex", gap: 40, fontSize: 26, color: "#a4a29b" }}>
          {["Subscriptions vs custom builds", "Monthly running costs", "Hidden fees"].map((f) => (
            <span key={f} style={{ display: "flex", border: "1px solid #2a2b30", borderRadius: 999, padding: "8px 20px" }}>{f}</span>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
