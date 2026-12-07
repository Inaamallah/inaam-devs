import "server-only";
import { handbookKb, supportKb, type Chunk } from "@/content/demo-data";
import { chat, LlmUnavailable, type Msg } from "@/lib/groq";
import { retrieve, type Hit } from "@/lib/retrieve";

/**
 * The demo agents. Each returns `engine: "live"` when a real model answered and
 * `engine: "scripted"` when the deterministic fallback did, and the UI shows which.
 */

export type Engine = "live" | "scripted";
export type Turn = { role: "user" | "assistant"; content: string };

type SupportAction = { type: "booking"; name?: string; when?: string; reason?: string } | { type: "handoff"; reason?: string } | null;

export type SupportResult = { engine: Engine; model?: string; reply: string; action: SupportAction; sources: { id: string; title: string }[] };

function parseJson<T>(text: string): T | null {
  try {
    return JSON.parse(text) as T;
  } catch {
    const m = text.match(/\{[\s\S]*\}/);
    if (!m) return null;
    try {
      return JSON.parse(m[0]) as T;
    } catch {
      return null;
    }
  }
}

function context(hits: Hit[]) {
  return hits.map((h) => `[${h.chunk.id}] ${h.chunk.title}: ${h.chunk.text}`).join("\n");
}

function lastUser(history: Turn[]) {
  return [...history].reverse().find((t) => t.role === "user")?.content ?? "";
}

/* ───────────────────────── Support chatbot ───────────────────────── */

const SUPPORT_SYSTEM = `You are the website assistant for Brightside Dental Studio (a fictional demo clinic).
Rules:
- Answer ONLY from CONTEXT. Never invent prices, times or policies.
- If CONTEXT does not answer, say you'll pass the question to the team and set action {"type":"handoff","reason":"..."}.
- Booking: if the visitor wants an appointment, collect their name, preferred day/time and reason, one question at a time. When you have all three, say you've sent a booking REQUEST to the front desk, who will confirm the exact time (never say it is booked or confirmed), and set action {"type":"booking","name":"...","when":"...","reason":"..."}.
- Be warm and brief: at most 60 words. Plain text, no markdown.
Respond as JSON: {"reply": string, "action": null | object, "sources": string[] (ids from CONTEXT you used)}`;

export async function supportReply(history: Turn[]): Promise<SupportResult> {
  const users = history.filter((t) => t.role === "user").map((t) => t.content);
  const hits = retrieve(supportKb, users.slice(-2).join(" "), 3);
  const byId = (ids: string[]) =>
    ids
      .map((id) => supportKb.find((c) => c.id === id))
      .filter((c): c is Chunk => Boolean(c))
      .map((c) => ({ id: c.id, title: c.title }));

  try {
    const messages: Msg[] = [
      { role: "system", content: `${SUPPORT_SYSTEM}\n\nCONTEXT:\n${context(hits) || "(nothing relevant found)"}` },
      ...history.slice(-6).map((t) => ({ role: t.role, content: t.content.slice(0, 500) }) as Msg),
    ];
    const { text, model } = await chat(messages, { json: true, maxTokens: 350 });
    const out = parseJson<{ reply?: string; action?: SupportAction; sources?: string[] }>(text);
    if (!out?.reply) throw new LlmUnavailable("bad json");
    return { engine: "live", model, reply: out.reply, action: out.action ?? null, sources: byId(out.sources ?? []) };
  } catch (e) {
    if (!(e instanceof LlmUnavailable)) console.error("supportReply", e);
    return scriptedSupport(history, hits);
  }
}

function scriptedSupport(history: Turn[], hits: Hit[]): SupportResult {
  const q = lastUser(history).toLowerCase();
  const bookingFlow = history.some((t) => t.role === "assistant" && /your name|which day/i.test(t.content));
  if (/\b(book|appointment|schedule)\b/.test(q) || bookingFlow) {
    if (!bookingFlow) {
      return { engine: "scripted", reply: "Happy to help you book. What's your name, and which day and time suit you best?", action: null, sources: [] };
    }
    return {
      engine: "scripted",
      reply: "Thanks! I've sent your booking request to the front desk. They'll confirm the exact time by email. Anything else?",
      action: { type: "booking", when: lastUser(history).slice(0, 60), reason: "From chat" },
      sources: [{ id: "booking", title: "Booking and cancellations" }],
    };
  }
  if (!hits.length) {
    return {
      engine: "scripted",
      reply: "I don't have that information, so I'll pass your question to the team and they'll get back to you. Can I help with hours, prices, insurance or booking?",
      action: { type: "handoff", reason: "Not covered by the knowledge base" },
      sources: [],
    };
  }
  return { engine: "scripted", reply: hits[0].chunk.text, action: null, sources: [{ id: hits[0].chunk.id, title: hits[0].chunk.title }] };
}

/* ───────────────────────── Knowledge assistant (RAG) ───────────────────────── */

export type KnowledgeResult = {
  engine: Engine;
  model?: string;
  answer: string;
  answered: boolean;
  citations: string[];
  retrieved: { id: string; title: string; score: number; text: string }[];
};

const KB_SYSTEM = `You answer employee questions using ONLY the handbook EXCERPTS provided.
- Cite every claim with the section id in square brackets, e.g. [§2.1].
- If the excerpts do not answer the question, set "answered": false and say the handbook doesn't cover it and who to ask (HR).
- At most 70 words. Plain text.
Respond as JSON: {"answer": string, "answered": boolean, "citations": string[]}`;

export async function knowledgeAnswer(question: string): Promise<KnowledgeResult> {
  const hits = retrieve(handbookKb, question, 3);
  const retrieved = hits.map((h) => ({ id: h.chunk.id, title: h.chunk.title, score: Math.round(h.score * 100) / 100, text: h.chunk.text }));

  if (!hits.length) {
    return {
      engine: "scripted",
      answer: "The handbook doesn't cover that, so I won't guess. Please ask HR directly.",
      answered: false,
      citations: [],
      retrieved,
    };
  }

  try {
    const { text, model } = await chat(
      [
        { role: "system", content: KB_SYSTEM },
        { role: "user", content: `EXCERPTS:\n${context(hits)}\n\nQUESTION: ${question.slice(0, 400)}` },
      ],
      { json: true, maxTokens: 350 },
    );
    const out = parseJson<{ answer?: string; answered?: boolean; citations?: string[] }>(text);
    if (!out?.answer) throw new LlmUnavailable("bad json");
    const valid = (out.citations ?? []).filter((c) => hits.some((h) => h.chunk.id === c));
    return { engine: "live", model, answer: out.answer, answered: out.answered !== false, citations: valid, retrieved };
  } catch (e) {
    if (!(e instanceof LlmUnavailable)) console.error("knowledgeAnswer", e);
    const top = hits[0].chunk;
    return { engine: "scripted", answer: `${top.text} [${top.id}]`, answered: true, citations: [top.id], retrieved };
  }
}

/* ───────────────────────── Lead qualification agent ───────────────────────── */

export type Lead = {
  name: string | null;
  company: string | null;
  need: string;
  budgetMax: number | null;
  timeline: string | null;
  urgency: "high" | "medium" | "low";
  service: "chatbot" | "knowledge" | "agent" | "unclear";
  missing: string[];
};

export type TraceStep = { tool: string; detail: string; ms: number };

export type LeadResult = {
  engine: Engine;
  model?: string;
  lead: Lead;
  score: number;
  tier: "hot" | "warm" | "cold";
  route: string;
  reply: string;
  crmId: string;
  trace: TraceStep[];
};

const LEAD_SYSTEM = `You are a lead qualification agent for an AI development studio. Extract facts from the enquiry. Never invent facts: use null when unknown.
Respond as JSON:
{"name": string|null, "company": string|null, "need": string (max 15 words), "budgetMax": number|null (USD, upper bound), "timeline": string|null, "urgency": "high"|"medium"|"low", "service": "chatbot"|"knowledge"|"agent"|"unclear", "missing": string[] (which of: name, company, need, budget, timeline are unknown), "reply": string (a short, friendly first reply to the sender, max 60 words, that answers them and asks for the most important missing detail; sign as "Inaam")}`;

/** Deterministic scoring tool: the model extracts, the code decides. */
export function scoreLead(l: Lead) {
  let s = 0;
  if (l.need && l.service !== "unclear") s += 25;
  if (l.budgetMax != null) s += l.budgetMax >= 1500 ? 25 : l.budgetMax >= 500 ? 15 : 5;
  if (l.timeline) s += 15;
  s += l.urgency === "high" ? 20 : l.urgency === "medium" ? 10 : 0;
  if (l.company) s += 10;
  if (l.name) s += 5;
  const tier: LeadResult["tier"] = s >= 70 ? "hot" : s >= 40 ? "warm" : "cold";
  const route =
    tier === "hot"
      ? "Offer a discovery call this week · notify Inaam on WhatsApp"
      : tier === "warm"
        ? "Send relevant case study · schedule follow-up in 3 days"
        : "Ask one clarifying question · add to nurture list";
  return { score: Math.min(100, s), tier, route };
}

export async function qualifyLead(enquiry: string): Promise<LeadResult> {
  const trace: TraceStep[] = [];
  const t0 = Date.now();
  let lead: Lead;
  let reply: string;
  let engine: Engine = "live";
  let model: string | undefined;

  try {
    const r = await chat(
      [
        { role: "system", content: LEAD_SYSTEM },
        { role: "user", content: enquiry.slice(0, 1200) },
      ],
      { json: true, maxTokens: 450, temperature: 0.1 },
    );
    const out = parseJson<Lead & { reply?: string }>(r.text);
    if (!out?.need) throw new LlmUnavailable("bad json");
    model = r.model;
    lead = {
      name: out.name ?? null,
      company: out.company ?? null,
      need: out.need,
      budgetMax: typeof out.budgetMax === "number" ? out.budgetMax : null,
      timeline: out.timeline ?? null,
      urgency: (["high", "medium", "low"] as const).includes(out.urgency) ? out.urgency : "low",
      service: (["chatbot", "knowledge", "agent", "unclear"] as const).includes(out.service) ? out.service : "unclear",
      missing: Array.isArray(out.missing) ? out.missing.slice(0, 5) : [],
    };
    reply = out.reply ?? "";
  } catch (e) {
    if (!(e instanceof LlmUnavailable)) console.error("qualifyLead", e);
    engine = "scripted";
    lead = heuristicLead(enquiry);
    reply = heuristicReply(lead);
  }
  trace.push({ tool: "extract_lead_fields", detail: `${engine === "live" ? model : "rules"} → ${[lead.name, lead.company].filter(Boolean).join(", ") || "anonymous"}`, ms: Date.now() - t0 });

  const t1 = Date.now();
  const { score, tier, route } = scoreLead(lead);
  trace.push({ tool: "score_lead", detail: `${score}/100 → ${tier}`, ms: Date.now() - t1 + 1 });

  const crmId = `LD-${(Math.abs(hash(enquiry)) % 90000) + 10000}`;
  trace.push({ tool: "crm.upsert_contact", detail: `${crmId} (simulated CRM)`, ms: 3 });
  trace.push({ tool: "draft_follow_up", detail: "first reply drafted, awaiting approval", ms: 1 });
  trace.push({ tool: tier === "hot" ? "notify.whatsapp" : "schedule.follow_up", detail: route, ms: 2 });

  return { engine, model, lead, score, tier, route, reply, crmId, trace };
}

function hash(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (Math.imul(31, h) + s.charCodeAt(i)) | 0;
  return h;
}

function heuristicLead(text: string): Lead {
  const t = text.toLowerCase();
  const name = text.match(/\b(?:i'?m|my name is|this is)\s+([A-Z][a-z]+)/)?.[1] ?? null;
  const company = text.match(/\b(?:at|from)\s+([A-Z][\w&]*(?:\s+[A-Z][\w&]*)*)/)?.[1] ?? null;
  const money = [...text.matchAll(/\$\s?(\d+(?:[.,]\d+)?)\s?(k)?/gi)].map((m) => parseFloat(m[1].replace(",", "")) * (m[2] ? 1000 : 1));
  const range = text.match(/\$?\s?(\d+)\s?-\s?(\d+)\s?k/i);
  const budgetMax = range ? parseInt(range[2]) * 1000 : money.length ? Math.max(...money) : null;
  const timeline = text.match(/\b(this week|next week|this month|next month|before \w+|by \w+|later this year|asap|q[1-4])\b/i)?.[0] ?? null;
  const service: Lead["service"] = /document|handbook|knowledge|pdf/.test(t)
    ? "knowledge"
    : /automat|workflow|agent|follow.?up|crm/.test(t)
      ? "agent"
      : /chatbot|assistant|questions|whatsapp|support/.test(t)
        ? "chatbot"
        : "unclear";
  const urgency: Lead["urgency"] = /this week|asap|urgent|before/.test(t) ? "high" : timeline ? "medium" : "low";
  const need = service === "unclear" ? "Not stated yet" : `${service === "knowledge" ? "Knowledge assistant" : service === "agent" ? "Workflow automation" : "AI assistant for customer questions"}`;
  const missing: string[] = (
    [
      ["name", name],
      ["company", company],
      ["budget", budgetMax],
      ["timeline", timeline],
    ] as const
  )
    .filter(([, v]) => v == null)
    .map(([k]) => k);
  if (service === "unclear") missing.unshift("need");
  return { name, company, need, budgetMax, timeline, urgency, service, missing };
}

function heuristicReply(l: Lead) {
  const hi = l.name ? `Hi ${l.name},` : "Hi,";
  if (l.service === "unclear") return `${hi} thanks for reaching out! Yes, I build AI chatbots and agents. What task or problem would you most like AI to handle for your business? — Inaam`;
  if (!l.budgetMax) return `${hi} thanks for the details. That sounds like a good fit for an AI assistant. Do you have a rough budget and timeline in mind? Then I can suggest the right option. — Inaam`;
  return `${hi} thanks, this is a great fit for what I build. Would a 30-minute call this week work to walk through your workflow? — Inaam`;
}
