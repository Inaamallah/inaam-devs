"use client";

import { useRef, useState } from "react";
import { FileText, Search } from "lucide-react";
import { handbookDoc, handbookKb } from "@/content/demo-data";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { DemoError, EngineBadge, postJson, SuggestionChips, TypingDots, type Engine } from "./shared";

type Res = {
  engine: Engine;
  model?: string;
  answer: string;
  answered: boolean;
  citations: string[];
  retrieved: { id: string; title: string; score: number; text: string }[];
};

export function KnowledgeDemo() {
  const [q, setQ] = useState("");
  const [asked, setAsked] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [res, setRes] = useState<Res | null>(null);
  const [open, setOpen] = useState<string | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const { contextSafe } = useGSAP({ scope: root });

  const reveal = contextSafe(() => {
    if (!window.matchMedia(MOTION_OK).matches) return;
    gsap.fromTo("[data-hit]", { x: -12, autoAlpha: 0 }, { x: 0, autoAlpha: 1, stagger: 0.08, duration: 0.5, ease: "expo.out" });
    gsap.fromTo("[data-bar]", { scaleX: 0 }, { scaleX: 1, stagger: 0.08, duration: 0.8, ease: "expo.out" });
    gsap.fromTo("[data-answer]", { y: 10, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.6, delay: 0.2, ease: "expo.out" });
  });

  const ask = async (question: string) => {
    const text = question.trim();
    if (!text || busy) return;
    setBusy(true);
    setError("");
    setAsked(text);
    setQ("");
    setOpen(null);
    try {
      const r = await postJson<Res>("/api/demo/knowledge", { question: text });
      setRes(r);
      requestAnimationFrame(reveal);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  };

  const retrievedIds = new Set(res?.retrieved.map((r) => r.id));
  const maxScore = Math.max(1, ...(res?.retrieved.map((r) => r.score) ?? [1]));

  // Turn "[§2.1]" markers into buttons that open the cited section.
  const renderAnswer = (answer: string) =>
    answer.split(/(\[§[\d.]+\])/g).map((part, i) => {
      const id = part.match(/^\[(§[\d.]+)\]$/)?.[1];
      if (!id) return <span key={i}>{part}</span>;
      return (
        <button
          key={i}
          type="button"
          onClick={() => setOpen(id)}
          className="mx-0.5 rounded bg-signal/15 px-1.5 font-mono text-[0.75rem] text-signal hover:bg-signal/25"
          aria-label={`Open handbook section ${id}`}
        >
          {id}
        </button>
      );
    });

  return (
    <div ref={root} className="grid gap-4 lg:grid-cols-[0.8fr_1.2fr]">
      {/* The document */}
      <div className="rounded-2xl border border-night-line bg-night-2 p-4">
        <div className="mb-3 flex items-center gap-2.5">
          <FileText aria-hidden className="size-4 text-fog-2" />
          <div>
            <p className="text-sm font-medium">{handbookDoc.name}</p>
            <p className="font-mono text-[0.65rem] text-fog-2">{handbookDoc.note}</p>
          </div>
        </div>
        <ul className="grid max-h-[26rem] gap-1 overflow-y-auto pr-1">
          {handbookKb.map((c) => {
            const hit = retrievedIds.has(c.id);
            const cited = res?.citations.includes(c.id);
            const isOpen = open === c.id;
            return (
              <li key={c.id}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : c.id)}
                  aria-expanded={isOpen}
                  className={`w-full rounded-lg px-3 py-2 text-left text-[0.85rem] transition-colors ${
                    cited ? "bg-signal/15 text-fog" : hit ? "bg-white/[0.06] text-fog" : "text-fog-2 hover:bg-white/[0.04]"
                  }`}
                >
                  <span className="flex items-center justify-between gap-2">
                    {c.title}
                    {cited && <span className="font-mono text-[0.62rem] text-signal">cited</span>}
                    {!cited && hit && <span className="font-mono text-[0.62rem] text-fog-2">retrieved</span>}
                  </span>
                  {isOpen && <span className="mt-2 block leading-relaxed text-fog-2">{c.text}</span>}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Q&A */}
      <div className="flex min-h-[30rem] flex-col rounded-2xl border border-night-line bg-night-2">
        <div className="flex items-center justify-between border-b border-night-line px-4 py-3">
          <p className="text-sm font-medium">Ask the handbook</p>
          <EngineBadge engine={res?.engine ?? null} model={res?.model} />
        </div>

        <div className="flex-1 space-y-5 p-4" aria-live="polite">
          {!res && !busy && !error && (
            <p className="text-[0.93rem] leading-relaxed text-fog-2">
              Ask a question an employee might ask. The assistant first <span className="text-fog">retrieves</span> the most relevant sections, then{" "}
              <span className="text-fog">answers only from them</span>, citing each one. If the handbook doesn&apos;t cover it, it says so.
            </p>
          )}
          {asked && (
            <p className="text-[0.95rem]">
              <span className="font-mono text-xs text-fog-2">Q · </span>
              {asked}
            </p>
          )}
          {busy && (
            <p className="flex items-center gap-2 text-sm text-fog-2">
              <Search aria-hidden className="size-4" /> Retrieving and reading sections <TypingDots />
            </p>
          )}
          {error && <DemoError message={error} />}

          {res && !busy && (
            <>
              <div>
                <p className="eyebrow mb-2 text-fog-2">Step 1 · Retrieval (keyword search, top 3)</p>
                {res.retrieved.length ? (
                  <ul className="grid gap-1.5">
                    {res.retrieved.map((r) => (
                      <li key={r.id} data-hit className="grid grid-cols-[1fr_6rem] items-center gap-3 text-[0.82rem]">
                        <span className="truncate text-fog">{r.title}</span>
                        <span className="relative h-1.5 overflow-hidden rounded-full bg-white/10" title={`Relevance score ${r.score}`}>
                          <span data-bar className="absolute inset-y-0 left-0 origin-left rounded-full bg-signal" style={{ width: `${(r.score / maxScore) * 100}%` }} />
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-fog-2">No section matched, so no model call was made.</p>
                )}
              </div>
              <div data-answer>
                <p className="eyebrow mb-2 text-fog-2">Step 2 · Grounded answer</p>
                <p className={`rounded-xl px-4 py-3 leading-relaxed ${res.answered ? "bg-white/[0.07]" : "border border-white/10 text-fog-2"}`}>{renderAnswer(res.answer)}</p>
                {res.citations.length > 0 && (
                  <p className="mt-2 flex flex-wrap items-center gap-1.5 text-[0.75rem] text-fog-2">
                    Cited:
                    {res.citations.map((id) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setOpen(id)}
                        className="rounded bg-signal/15 px-1.5 font-mono text-signal hover:bg-signal/25"
                        aria-label={`Open handbook section ${id}`}
                      >
                        {handbookKb.find((c) => c.id === id)?.title ?? id}
                      </button>
                    ))}
                  </p>
                )}
              </div>
            </>
          )}
        </div>

        <div className="space-y-3 border-t border-night-line p-3 sm:p-4">
          {!res && <SuggestionChips items={handbookDoc.suggestions} onPick={ask} disabled={busy} />}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              ask(q);
            }}
            className="flex gap-2"
          >
            <label htmlFor="kb-input" className="sr-only">
              Ask the handbook a question
            </label>
            <input
              id="kb-input"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              maxLength={400}
              autoComplete="off"
              placeholder="e.g. How much can I expense for a client dinner?"
              className="min-h-11 flex-1 rounded-full border border-white/10 bg-night px-4 text-[0.95rem] text-fog placeholder:text-fog-2/70 focus:border-signal focus:outline-none"
            />
            <button type="submit" disabled={busy || q.trim().length < 3} className="min-h-11 rounded-full bg-signal px-5 text-sm font-medium text-night disabled:opacity-40">
              Ask
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
