import type { Offer } from "@/content/copy";

export type Card = { name: string; text: string; link?: { label: string; href: string } };

export type PageSection =
  | { type: "cards"; id: string; eyebrow: string; title: string; sub?: string; items: readonly Card[]; cols?: 2 | 3; note?: string }
  | { type: "steps"; id: string; eyebrow: string; title: string; sub?: string; items: readonly { name: string; text: string }[] }
  | { type: "packages"; eyebrow: string; title: string; sub: string; canDoLabel: string }
  | { type: "demo"; id: string; demo: "support" | "voice" | "lead" | "knowledge"; eyebrow: string; title: string; sub: string; label: string }
  | { type: "process" };

/** A service or solution page built from the shared ServicePage template. */
export type ServicePageConfig = {
  /** URL path, e.g. "/services/websites". */
  path: string;
  offer: Offer["id"];
  breadcrumb: { parent: { name: string; href: string }; name: string };
  seo: { title: string; description: string };
  schema: { name: string; serviceType: string; audience: string };
  hero: { eyebrow: string; title: string; answer: string; facts: readonly string[] };
  ogLabel: string;
  sections: readonly PageSection[];
  faq: { eyebrow: string; title: string; items: readonly { q: string; a: string }[] };
  cta: { title: string; sub: string; button: string };
};
