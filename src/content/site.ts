/**
 * Site-wide facts. Every contact detail here was confirmed by Inaam on 2026-12-06.
 *
 * The canonical domain. Every canonical tag, og:url, sitemap, robots.txt and JSON-LD URL is built from it.
 * NEXT_PUBLIC_SITE_URL can override it (e.g. for a staging domain), but a *.vercel.app value is ignored:
 * deployment hostnames must never become the canonical, or search engines index the duplicate instead.
 */
export const CANONICAL_URL = "https://www.inaamdevs.tech";

function resolveSiteUrl() {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (fromEnv && !/\.vercel\.app(\/|$)/i.test(fromEnv)) return fromEnv.replace(/\/$/, "");
  return CANONICAL_URL;
}

export const site = {
  /** The business name. Inaam is the person behind it; the copy stays first person ("I build…"). */
  brand: "InaamDevs",
  name: "Inaam",
  fullName: "Inaamallah Sarfraz",
  handle: "inaamdevs",
  role: "AI & Web Developer",
  url: resolveSiteUrl(),
  location: "Karachi, Pakistan",
  timezone: "PKT (GMT+5)",
  description:
    "Inaam builds custom AI chatbots, voice agents, AI software and websites for small businesses and startups: assistants that capture more leads, answer customers and calls after hours, follow up in minutes and take repetitive work off your team.",
  /** Short form for the meta description (Google shows ~155 characters). */
  metaDescription:
    "AI chatbots and voice agents that capture more leads, answer customers after hours and follow up in minutes. Fixed-price builds from $450. Try the demos.",
  /** One plain sentence that defines the business: shown under the hero headline and quoted by search and AI answers. */
  definition:
    "InaamDevs is Inaamallah Sarfraz's AI development practice in Karachi, Pakistan, building custom AI chatbots, AI agents, voice agents and websites that help small businesses and startups worldwide capture more leads and answer customers around the clock.",
  replyPromise: "I reply to every enquiry within 24 hours.",
  contact: {
    email: "inaam@inaamdevs.tech",
    linkedin: "https://www.linkedin.com/in/inaamallah/",
    github: "https://github.com/Inaamallah",
    whatsappDisplay: "+92 331 372 5487",
    whatsappNumber: "923313725487",
  },
} as const;

export function whatsappLink(text?: string) {
  const base = `https://wa.me/${site.contact.whatsappNumber}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export function mailtoLink(subject: string, body?: string) {
  const params = new URLSearchParams({ subject });
  if (body) params.set("body", body);
  return `mailto:${site.contact.email}?${params.toString().replace(/\+/g, "%20")}`;
}

export const nav = [
  { label: "Services", href: "/#services" },
  { label: "Solutions", href: "/#demos" },
  { label: "Projects", href: "/#projects" },
  { label: "Process", href: "/#process" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
] as const;

export const primaryCta = { label: "Discuss your project", href: "/#contact" } as const;
