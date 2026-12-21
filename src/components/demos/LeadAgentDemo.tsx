"use client";

import { useRef, useState } from "react";
import { Bell, Check, Database, Gauge, Inbox, PenLine, ScanSearch } from "lucide-react";
import { leadPresets } from "@/content/demo-data";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { DemoError, EngineBadge, postJson, type Engine } from "./shared";

type Lead = {
  name: string | null;
  company: string | null;
  need: string;
  budgetMax: number | null;
  timeline: string | null;
  urgency: "high" | "medium" | "low";
  service: string;
  missing: string[];
};
type Res = {
  engine: Engine;
  model?: string;
  lead: Lead;
  score: number;
  tier: "hot" | "warm" | "cold";
  route: string;
  reply: string;
  crmId: string;
  trace: { tool: string; detail: string; ms: number }[];
};

const NODES = [
  { icon: Inbox, label: "Enquiry in" },
  { icon: ScanSearch, label: "Extract" },
  { icon: Gauge, label: "Score" },
  { icon: Database, label: "CRM" },
  { icon: PenLine, label: "Draft reply" },
  { icon: Bell, label: "Route" },
];

const tierStyle = { hot: "bg-signal text-night", warm: "bg-[#f3c98b] text-night", cold: "bg-white/15 text-fog" };

export function LeadAgentDemo() {
  const [text, setText] = useState<string>(leadPresets[0].text);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [res, setRes] = useState<Res | null>(null);
  const [approved, setApproved] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const { contextSafe } = useGSAP({ scope: root });

  const playWorkflow = contextSafe(() => {
    const nodes = gsap.utils.toArray<HTMLElement>("[data-node]");
    const links = gsap.utils.toArray<HTMLElement>("[data-link]");
    if (!window.matchMedia(MOTION_OK).matches) {
      gsap.set(nodes, { "--on": 1 });
      gsap.set(links, { scaleX: 1, scaleY: 1 });
      gsap.set("[data-result]", { autoAlpha: 1, y: 0 });
      return;
    }
    const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
    tl.set(nodes, { "--on": 0 }).set(links, { scaleX: 0, scaleY: 0 }).set("[data-result]", { autoAlpha: 0, y: 14 });
    nodes.forEach((n, i) => {
      tl.to(n, { "--on": 1, duration: 0.35 }, i * 0.32);
      tl.fromTo(n, { scale: 0.92 }, { scale: 1, duration: 0.5, ease: "back.out(3)" }, i * 0.32);
      if (links[i]) tl.to(links[i], { scaleX: 1, scaleY: 1, duration: 0.3, ease: "power2.inOut" }, i * 0.32 + 0.15);
    });
    tl.to("[data-result]", { autoAlpha: 1, y: 0, stagger: 0.08, duration: 0.6 }, ">-0.1");
  });

  const run = async () => {
    if (busy || text.trim().length < 4) return;
    setBusy(true);
    setError("");
    setApproved(false);
    try {
      const r = await postJson<Res>("/api/demo/lead", { enquiry: text });
      setRes(r);
      requestAnimationFrame(playWorkflow);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div ref={root} className="grid gap-4 lg:grid-cols-[0.85fr_1.15fr]">
      <div className="flex flex-col rounded-2xl border border-night-line bg-night-2 p-4">
        <p className="text-sm font-medium">Incoming enquiry</p>
        <p className="mt-1 text-[0.82rem] text-fog-2">Pick a sample or write your own, then run the agent.</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {leadPresets.map((p) => (
            <button
              key={p.label}
              type="button"
              onClick={() => setText(p.text)}
              className={`rounded-full border px-3 py-1.5 text-[0.8rem] transition-colors ${text === p.text ? "border-signal text-fog" : "border-white/15 text-fog-2 hover:border-white/40"}`}
            >
              {p.label}
            </button>
          ))}
        </div>
        <label htmlFor="lead-input" className="sr-only">
          Enquiry text
        </label>
        <textarea
          id="lead-input"
          value={text}
          onChange={(e) => setText(e.target.value)}
          maxLength={1200}
          rows={7}
          className="mt-3 w-full flex-1 resize-none rounded-xl border border-white/10 bg-night p-3 text-[0.9rem] leading-relaxed text-fog focus:border-signal focus:outline-none"
        />
        <button
          type="button"
          onClick={run}
          disabled={busy || text.trim().length < 4}
          className="mt-3 min-h-11 rounded-full bg-signal px-5 text-sm font-medium text-night transition-opacity disabled:opacity-50"
        >
          {busy ? "Agent running…" : "Run the agent"}
        </button>
      </div>

      <div className="rounded-2xl border border-night-line bg-night-2 p-4">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium">Workflow</p>
          <EngineBadge engine={res?.engine ?? null} model={res?.model} />
        </div>

        {/* Workflow diagram */}
        <ol className="mt-4 grid grid-cols-3 gap-y-5 sm:flex sm:items-center" aria-label="Agent workflow steps">
          {NODES.map(({ icon: Icon, label }, i) => (
            <li key={label} className="flex items-center sm:flex-1">
              <div
                data-node
                style={{ ["--on" as string]: res ? 1 : 0 }}
                className={`mx-auto flex flex-col items-center gap-1.5 text-center ${busy && i === 0 ? "animate-pulse" : ""}`}
              >
                <span
                  className="grid size-11 place-items-center rounded-xl border transition-colors"
                  style={{
                    borderColor: "color-mix(in srgb, var(--color-signal) calc(var(--on) * 100%), rgb(255 255 255 / 0.12))",
                    background: "color-mix(in srgb, var(--color-signal) calc(var(--on) * 14%), transparent)",
                    color: "color-mix(in srgb, var(--color-signal) calc(var(--on) * 100%), var(--color-fog-2))",
                  }}
                >
                  <Icon aria-hidden className="size-5" />
                </span>
                <span className="font-mono text-[0.62rem] text-fog-2">{label}</span>
              </div>
              {i < NODES.length - 1 && <span data-link aria-hidden className="hidden h-px flex-1 origin-left bg-signal/70 sm:block" style={{ transform: res ? "none" : "scaleX(0)" }} />}
            </li>
          ))}
        </ol>

        {error && (
          <div className="mt-4">
            <DemoError message={error} />
          </div>
        )}

        {!res && !error && (
          <p className="mt-6 rounded-xl border border-dashed border-white/15 p-4 text-[0.9rem] leading-relaxed text-fog-2">
            The agent reads the enquiry, pulls out who it is, what they need, budget and timeline, scores the lead with fixed rules, records it in the CRM, drafts a
            first reply for your approval, and routes it: hot leads go straight to you.
          </p>
        )}

        {res && (
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <div data-result className="rounded-xl border border-night-line p-3.5">
              <div className="flex items-center justify-between">
                <p className="font-mono text-[0.68rem] text-fog-2">CRM · {res.crmId}</p>
                <span className={`rounded-full px-2 py-0.5 font-mono text-[0.65rem] uppercase ${tierStyle[res.tier]}`}>
                  {res.tier} · {res.score}
                </span>
              </div>
              <dl className="mt-3 grid grid-cols-[5.5rem_1fr] gap-x-2 gap-y-1.5 text-[0.83rem]">
                {(
                  [
                    ["Name", res.lead.name],
                    ["Company", res.lead.company],
                    ["Need", res.lead.need],
                    ["Budget", res.lead.budgetMax ? `up to $${res.lead.budgetMax.toLocaleString("en-US")}` : null],
                    ["Timeline", res.lead.timeline],
                    ["Urgency", res.lead.urgency],
                  ] as const
                ).map(([k, v]) => (
                  <div key={k} className="contents">
                    <dt className="text-fog-2">{k}</dt>
                    <dd className={v ? "text-fog" : "text-fog-2/60 italic"}>{v ?? "unknown"}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div data-result className="flex flex-col rounded-xl border border-night-line p-3.5">
              <p className="font-mono text-[0.68rem] text-fog-2">Drafted reply · needs your approval</p>
              <p className="mt-2 flex-1 text-[0.86rem] leading-relaxed whitespace-pre-line">{res.reply}</p>
              <button
                type="button"
                onClick={() => setApproved(true)}
                disabled={approved}
                className="mt-3 inline-flex min-h-10 items-center justify-center gap-2 rounded-full border border-white/20 px-4 text-[0.82rem] hover:border-signal disabled:border-signal/40 disabled:text-signal"
              >
                {approved ? (
                  <>
                    <Check aria-hidden className="size-4" /> Approved (demo: nothing is sent)
                  </>
                ) : (
                  "Approve & send"
                )}
              </button>
            </div>

            <div data-result className="rounded-xl border border-night-line p-3.5 sm:col-span-2">
              <p className="font-mono text-[0.68rem] text-fog-2">Agent trace</p>
              <ol className="mt-2 grid gap-1 font-mono text-[0.74rem]">
                {res.trace.map((t) => (
                  <li key={t.tool} className="flex flex-wrap gap-x-2">
                    <span className="text-signal">{t.tool}()</span>
                    <span className="text-fog-2">→ {t.detail}</span>
                    <span className="ml-auto text-fog-2/70">{t.ms}ms</span>
                  </li>
                ))}
              </ol>
              <p className="mt-3 text-[0.82rem] text-fog">
                <span className="text-fog-2">Next action: </span>
                {res.route}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
