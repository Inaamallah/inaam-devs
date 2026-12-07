import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { logoDataUri } from "@/components/brand/Logo";
import { site } from "@/content/site";

export const alt = `${site.brand}: AI agents, chatbots, AI software and websites`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const photo = await readFile(join(process.cwd(), "public/images/inaam.jpeg"));
  const src = `data:image/jpeg;base64,${photo.toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#0e0f12", color: "#edebe5", padding: 64, fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", flexDirection: "column", flex: 1, justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 26 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={logoDataUri("signal")} width={48} height={48} alt="" />
            <span style={{ fontWeight: 700 }}>{site.brand}</span>
            <span style={{ color: "#a4a29b" }}>· by {site.name}</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 70, lineHeight: 1.05, letterSpacing: -2, maxWidth: 720 }}>
            <span>AI agents and chatbots</span>
            <span style={{ color: "#c8f03c" }}>that do the work,</span>
            <span style={{ color: "#a4a29b" }}>not just the talking.</span>
          </div>
          <div style={{ display: "flex", gap: 28, fontSize: 22, color: "#a4a29b" }}>
            <span>Chatbots</span>
            <span>AI agents</span>
            <span>AI software</span>
            <span>Websites</span>
            <span style={{ color: "#c8f03c" }}>Live demos inside</span>
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} width={300} height={380} alt="" style={{ borderRadius: 28, objectFit: "cover", alignSelf: "center" }} />
      </div>
    ),
    size,
  );
}
