import { SHOW_PRICES, services } from "@/content/copy";
import { guides } from "@/content/guides";
import { projects } from "@/content/projects";
import { site } from "@/content/site";

/**
 * /llms.txt: a plain-text summary of the site for AI tools (llmstxt.org format).
 * Built from the same content files as the pages, so it never drifts from them. Facts only, no instructions.
 */
export function GET() {
  const packages = services.offers.flatMap((o) =>
    o.packages.map((pkg) => `- ${pkg.name} (${o.label}): ${SHOW_PRICES ? `${pkg.price}, ` : ""}${pkg.priceNote}, ${pkg.timeline}`),
  );
  const work = projects.map((p) => {
    const results = p.evidence?.length ? ` Results: ${p.evidence.map((e) => `${e.label} ${e.value}${e.note ? ` (${e.note})` : ""}`).join("; ")}.` : "";
    return `- [${p.name}](${site.url}/work/${p.slug}): ${p.oneLiner}${results}`;
  });

  const body = [
    `# ${site.brand}`,
    "",
    `> ${site.definition}`,
    "",
    site.description,
    "",
    "## Services",
    ...packages,
    ...(SHOW_PRICES ? [`- ${services.care.title}: ${services.care.price}`] : []),
    "",
    "## Service pages",
    `- [AI chatbots](${site.url}/services/ai-chatbots): custom chatbots that answer from your own content, with sources and human handoff`,
    `- [AI agents](${site.url}/services/ai-agents): custom agents that qualify leads, update your tools and follow up, with approval before they act`,
    `- [AI software](${site.url}/services/ai-software): custom web apps, internal tools and AI features, tested on real examples`,
    `- [Websites](${site.url}/services/websites): fast, custom-designed business websites with an optional AI chatbot`,
    `- [AI chatbot for clinics](${site.url}/solutions/ai-chatbot-for-clinics): answers patients' routine questions and takes booking requests, never gives medical advice`,
    "",
    "## Guides",
    ...guides.map((g) => `- [${g.title}](${site.url}/guides/${g.slug}): ${g.answer}`),
    "",
    "## Case studies",
    ...work,
    "",
    "## About",
    `- [About ${site.fullName}](${site.url}/#about)`,
    `- [Frequently asked questions](${site.url}/#faq)`,
    `- [Privacy notice](${site.url}/privacy)`,
    "",
    "## Contact",
    `- Email: ${site.contact.email}`,
    `- LinkedIn: ${site.contact.linkedin}`,
    `- GitHub: ${site.contact.github}`,
    "",
  ].join("\n");

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
