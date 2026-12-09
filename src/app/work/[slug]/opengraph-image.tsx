import { ImageResponse } from "next/og";
import { logoDataUri } from "@/components/brand/Logo";
import { projects } from "@/content/projects";
import { site } from "@/content/site";

export const alt = `${site.brand} case study`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

/** Share preview for each case study: name, one-liner and the headline results (if measured). */
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug) ?? projects[0];
  const stats = (p.evidence ?? []).slice(0, 3);

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#0e0f12", color: "#edebe5", padding: 64, fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 26 }}>
          <img src={logoDataUri("signal")} width={48} height={48} alt="" />
          <span style={{ fontWeight: 700 }}>{site.brand}</span>
          <span style={{ color: "#a4a29b" }}>· Case study</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <span style={{ fontSize: 26, color: "#c8f03c" }}>{p.kind}</span>
          <span style={{ fontSize: 84, lineHeight: 1, letterSpacing: -2 }}>{p.name}</span>
          <span style={{ fontSize: 30, lineHeight: 1.3, color: "#a4a29b", maxWidth: 980 }}>{p.oneLiner}</span>
        </div>
        <div style={{ display: "flex", gap: 48 }}>
          {stats.length > 0 ? (
            stats.map((e) => (
              <div key={e.label} style={{ display: "flex", flexDirection: "column" }}>
                <span style={{ fontSize: 56, color: "#c8f03c" }}>{e.value}</span>
                <span style={{ fontSize: 22, color: "#a4a29b" }}>{e.label}</span>
              </div>
            ))
          ) : (
            <span style={{ fontSize: 24, color: "#a4a29b" }}>{p.tech.slice(0, 5).join(" · ")}</span>
          )}
        </div>
      </div>
    ),
    size,
  );
}
