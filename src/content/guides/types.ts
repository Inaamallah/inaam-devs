import type { Offer } from "@/content/copy";

export type Block =
  | { type: "p"; text: string }
  | { type: "list"; items: readonly string[]; ordered?: boolean }
  | { type: "table"; head: readonly string[]; rows: readonly (readonly string[])[]; caption?: string }
  | { type: "packages"; offer: Offer["id"] }
  | { type: "cta"; text: string; href: string; label: string };

export type Section = { id: string; h2: string; blocks: readonly Block[] };

export type Guide = {
  slug: string;
  published: string;
  updated: string;
  readMinutes: number;
  seo: { title: string; description: string };
  title: string;
  /** 40–60 word direct answer shown first: the part search engines and AI assistants quote. */
  answer: string;
  /** Three short labels for the share image. */
  ogPoints: readonly string[];
  sections: readonly Section[];
  faq: { eyebrow: string; title: string; items: readonly { q: string; a: string }[] };
  sources: readonly { label: string; href: string }[];
  related: readonly { label: string; href: string }[];
  cta: { title: string; sub: string; button: string };
};
