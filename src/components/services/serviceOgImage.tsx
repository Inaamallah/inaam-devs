import { ImageResponse } from "next/og";
import { logoDataUri } from "@/components/brand/Logo";
import type { ServicePageConfig } from "@/content/services/types";
import { site } from "@/content/site";

export const serviceOgSize = { width: 1200, height: 630 };

export function serviceOgImage(c: ServicePageConfig) {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#0e0f12", color: "#edebe5", padding: 64, fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 26 }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse renders plain img, not next/image */}
          <img src={logoDataUri("signal")} width={48} height={48} alt="" />
          <span style={{ fontWeight: 700 }}>{site.brand}</span>
          <span style={{ color: "#a4a29b" }}>· {c.breadcrumb.parent.name === "Solutions" ? "Solution" : "Service"}</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <span style={{ fontSize: 26, color: "#c8f03c" }}>{c.ogLabel}</span>
          <span style={{ fontSize: 76, lineHeight: 1.02, letterSpacing: -2, maxWidth: 1000 }}>{c.hero.title}</span>
        </div>
        <div style={{ display: "flex", gap: 20, fontSize: 24, color: "#a4a29b" }}>
          {c.hero.facts.slice(0, 3).map((f) => (
            <span key={f} style={{ display: "flex", border: "1px solid #2a2b30", borderRadius: 999, padding: "8px 20px" }}>
              {f}
            </span>
          ))}
        </div>
      </div>
    ),
    serviceOgSize,
  );
}
