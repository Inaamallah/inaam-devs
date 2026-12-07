import type { Chunk } from "@/content/demo-data";

/**
 * Small BM25 retriever for the demo knowledge bases. Pure TypeScript, so it runs on the server
 * (feeding the LLM) and as the scripted fallback.
 */

const STOP = new Set(
  "a an and are as at be but by can do does for from get got have how i if in is it its me my of on or our so that the their them there this to us was we what when where which who why will with you your i'm i'd im id please hi hello hey".split(
    " ",
  ),
);

const SYNONYMS: Record<string, string[]> = {
  vacation: ["leave", "annual"],
  holiday: ["leave", "annual"],
  holidays: ["leave", "annual"],
  pto: ["leave", "annual"],
  sick: ["sick", "unwell", "absence"],
  ill: ["sick", "unwell"],
  wfh: ["remote"],
  home: ["remote"],
  dinner: ["meal", "meals", "client"],
  lunch: ["meal", "meals"],
  expense: ["expenses", "reimbursed", "claim"],
  expensing: ["expenses", "reimbursed", "claim"],
  open: ["hours", "opening"],
  saturday: ["saturday", "hours"],
  sunday: ["sundays", "closed"],
  cost: ["costs", "price"],
  price: ["costs"],
  much: ["costs"],
  book: ["booking", "booked", "appointment"],
  appointment: ["appointments", "booking"],
  checkup: ["check-up", "check", "examination"],
  "check-up": ["check", "examination"],
  whitening: ["whitening"],
  park: ["parking"],
  where: ["location"],
  pain: ["emergency", "emergencies"],
  insurance: ["insurance", "accept", "insurers"],
  delta: ["delta", "insurance"],
  braces: ["orthodontic", "aligners", "braces"],
  quit: ["notice"],
  resign: ["notice"],
  training: ["learning", "courses"],
  course: ["learning", "courses"],
};

function tokens(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9$\-\s]/g, " ")
    .split(/\s+/)
    .map((t) => t.replace(/^-+|-+$/g, ""))
    .filter((t) => t && !STOP.has(t))
    .map((t) => (t.length > 4 && t.endsWith("s") ? t.slice(0, -1) : t));
}

function expand(query: string): string[] {
  const base = tokens(query);
  const out = [...base];
  for (const t of query.toLowerCase().split(/\W+/)) {
    const syn = SYNONYMS[t] ?? SYNONYMS[t.replace(/s$/, "")];
    if (syn) out.push(...tokens(syn.join(" ")));
  }
  return out;
}

export type Hit = { chunk: Chunk; score: number };

export function retrieve(chunks: Chunk[], query: string, k = 3): Hit[] {
  const docs = chunks.map((c) => tokens(`${c.title} ${c.title} ${c.text}`));
  const avg = docs.reduce((s, d) => s + d.length, 0) / docs.length;
  const df = new Map<string, number>();
  for (const d of docs) for (const t of new Set(d)) df.set(t, (df.get(t) ?? 0) + 1);
  const q = expand(query);
  const k1 = 1.4;
  const b = 0.7;
  const N = docs.length;

  const scored = docs.map((d, i) => {
    let score = 0;
    for (const t of new Set(q)) {
      const f = d.filter((x) => x === t).length;
      if (!f) continue;
      const idf = Math.log(1 + (N - (df.get(t) ?? 0) + 0.5) / ((df.get(t) ?? 0) + 0.5));
      score += (idf * (f * (k1 + 1))) / (f + k1 * (1 - b + (b * d.length) / avg));
    }
    return { chunk: chunks[i], score };
  });

  const ranked = scored.sort((a, b2) => b2.score - a.score);
  const top = ranked[0]?.score ?? 0;
  // Keep only hits that are reasonably close to the best one, so weak matches don't dilute the context.
  return ranked.filter((h) => h.score > 0.8 && h.score >= top * 0.25).slice(0, k);
}
