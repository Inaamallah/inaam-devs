import type { MetadataRoute } from "next";
import { guides } from "@/content/guides";
import { projects } from "@/content/projects";
import { site } from "@/content/site";

/** Bump when the content of the page changes; Google uses lastmod only when it's accurate. */
const updated = {
  home: "2026-12-10",
  work: "2026-12-10",
  services: "2026-12-10",
  privacy: "2026-12-09",
};

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site.url}/`, lastModified: updated.home, changeFrequency: "monthly", priority: 1 },
    ...projects.map((p) => ({
      url: `${site.url}/work/${p.slug}`,
      lastModified: updated.work,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    { url: `${site.url}/services/ai-chatbots`, lastModified: updated.services, changeFrequency: "monthly", priority: 0.9 },
    { url: `${site.url}/services/ai-agents`, lastModified: updated.services, changeFrequency: "monthly", priority: 0.9 },
    { url: `${site.url}/services/ai-software`, lastModified: updated.services, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}/services/websites`, lastModified: updated.services, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}/solutions/ai-chatbot-for-clinics`, lastModified: updated.services, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}/guides`, lastModified: guides[0].updated, changeFrequency: "monthly", priority: 0.6 },
    ...guides.map((g) => ({ url: `${site.url}/guides/${g.slug}`, lastModified: g.updated, changeFrequency: "monthly" as const, priority: 0.8 })),
    { url: `${site.url}/privacy`, lastModified: updated.privacy, changeFrequency: "yearly", priority: 0.2 },
  ];
}
