import { ImageResponse } from "next/og";
import { logoDataUri } from "@/components/brand/Logo";
import type { Guide } from "@/content/guides/types";
import { site } from "@/content/site";

export const guideOgSize = { width: 1200, height: 630 };

/** Share image for a guide: brand, title and three short points. Text only, so no extra fonts load. */
export function guideOgImage(g: Guide) {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#0e0f12", color: "#edebe5", padding: 64, fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 26 }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse renders plain img, not next/image */}
          <img src={logoDataUri("signal")} width={48} height={48} alt="" />
          <span style={{ fontWeight: 700 }}>{site.brand}</span>
          <span style={{ color: "#a4a29b" }}>· Guide</span>
        </div>
        <span style={{ fontSize: 72, lineHeight: 1.04, letterSpacing: -2, maxWidth: 1060 }}>{g.title}</span>
        <div style={{ display: "flex", gap: 20, fontSize: 24, color: "#a4a29b" }}>
          {g.ogPoints.map((f) => (
            <span key={f} style={{ display: "flex", border: "1px solid #2a2b30", borderRadius: 999, padding: "8px 20px" }}>
              {f}
            </span>
          ))}
        </div>
      </div>
    ),
    guideOgSize,
  );
}
