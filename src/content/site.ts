/**
 * Site-wide facts. Every contact detail here was confirmed by Inaam on 2026-12-06.
 * Change the domain in one place: NEXT_PUBLIC_SITE_URL (see .env.example).
 */
export const site = {
  /** The business name. Inaam is the person behind it; the copy stays first person ("I build…"). */
  brand: "InaamDevs",
  name: "Inaam",
  fullName: "Inaamallah Sarfraz",
  handle: "inaamdevs",
  role: "AI & Web Developer",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://inaamdevs.com").replace(/\/$/, ""),
  location: "Karachi, Pakistan",
  timezone: "PKT (GMT+5)",
  description:
    "Inaam builds custom AI agents, chatbots, AI software and websites for small businesses and startups: assistants that answer customers, qualify leads and run repetitive workflows, and fast websites that turn visitors into enquiries.",
  replyPromise: "I reply to every enquiry within 24 hours.",
  contact: {
    email: "inaamallah554@gmail.com",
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
