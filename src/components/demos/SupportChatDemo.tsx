"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUp, BookOpen, CalendarCheck, RotateCcw, UserRound } from "lucide-react";
import { supportBusiness } from "@/content/demo-data";
import { DemoError, EngineBadge, postJson, SuggestionChips, TypingDots, type Engine } from "./shared";

type Action = { type: "booking"; name?: string; when?: string; reason?: string } | { type: "handoff"; reason?: string } | null;
type Msg = { role: "user" | "assistant"; content: string; sources?: { id: string; title: string }[]; action?: Action };
type Res = { engine: Engine; model?: string; reply: string; action: Action; sources: { id: string; title: string }[] };

export function SupportChatDemo() {
  const [messages, setMessages] = useState<Msg[]>([{ role: "assistant", content: supportBusiness.greeting }]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [engine, setEngine] = useState<{ engine: Engine; model?: string } | null>(null);
  const scroller = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: "smooth" });
  }, [messages, busy]);

  const send = async (text: string) => {
    const content = text.trim();
    if (!content || busy) return;
    setError("");
    const next = [...messages, { role: "user" as const, content }];
    setMessages(next);
    setInput("");
    setBusy(true);
    try {
      const res = await postJson<Res>("/api/demo/support", { messages: next.slice(1).map(({ role, content: c }) => ({ role, content: c })) });
      setEngine({ engine: res.engine, model: res.model });
      setMessages((m) => [...m, { role: "assistant", content: res.reply, sources: res.sources, action: res.action }]);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  };

  const reset = () => {
    setMessages([{ role: "assistant", content: supportBusiness.greeting }]);
    setEngine(null);
    setError("");
  };

  return (
    <div className="flex h-[34rem] flex-col overflow-hidden rounded-2xl border border-night-line bg-night-2 sm:h-[36rem]">
      <div className="flex items-center justify-between gap-3 border-b border-night-line px-4 py-3">
        <div className="flex items-center gap-3">
          <span className="grid size-9 place-items-center rounded-full bg-[#7dd3fc]/15 font-semibold text-[#7dd3fc]">B</span>
          <div>
            <p className="text-sm font-medium">{supportBusiness.name}</p>
            <p className="font-mono text-[0.65rem] text-fog-2">{supportBusiness.note} · website chat</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <EngineBadge engine={engine?.engine ?? null} model={engine?.model} />
          <button type="button" onClick={reset} className="grid size-9 place-items-center rounded-full text-fog-2 hover:bg-white/5 hover:text-fog" aria-label="Restart conversation">
            <RotateCcw aria-hidden className="size-4" />
          </button>
        </div>
      </div>

      <div ref={scroller} className="flex-1 space-y-4 overflow-y-auto px-4 py-5" aria-live="polite">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
            <div className={`max-w-[85%] ${m.role === "user" ? "" : "space-y-2"}`}>
              <p
                className={`rounded-2xl px-4 py-2.5 text-[0.93rem] leading-relaxed ${
                  m.role === "user" ? "rounded-br-sm bg-signal text-night" : "rounded-bl-sm bg-white/[0.07] text-fog"
                }`}
              >
                {m.content}
              </p>
              {m.action?.type === "booking" && (
                <p className="flex items-start gap-2 rounded-xl border border-signal/30 bg-signal/[0.06] px-3 py-2 text-xs text-fog">
                  <CalendarCheck aria-hidden className="mt-0.5 size-3.5 shrink-0 text-signal" />
                  <span>
                    <span className="font-mono text-signal">booking.create_request</span> · {[m.action.name, m.action.when, m.action.reason].filter(Boolean).join(" · ") || "request logged"}
                    <span className="block text-fog-2">Simulated. In production this goes into your booking system.</span>
                  </span>
                </p>
              )}
              {m.action?.type === "handoff" && (
                <p className="flex items-start gap-2 rounded-xl border border-white/10 px-3 py-2 text-xs text-fog-2">
                  <UserRound aria-hidden className="mt-0.5 size-3.5 shrink-0" />
                  <span>
                    <span className="font-mono text-fog">handoff.to_human</span> · the question wasn&apos;t in the clinic&apos;s knowledge, so it goes to staff instead of a guess.
                  </span>
                </p>
              )}
              {!!m.sources?.length && (
                <p className="flex flex-wrap items-center gap-1.5 text-[0.7rem] text-fog-2">
                  <BookOpen aria-hidden className="size-3" /> Sources:
                  {m.sources.map((s) => (
                    <span key={s.id} className="rounded-full border border-white/10 px-2 py-0.5">
                      {s.title}
                    </span>
                  ))}
                </p>
              )}
            </div>
          </div>
        ))}
        {busy && (
          <div className="flex">
            <span className="rounded-2xl rounded-bl-sm bg-white/[0.07] px-4 py-3 text-fog-2">
              <TypingDots />
            </span>
          </div>
        )}
        {error && <DemoError message={error} />}
      </div>

      <div className="space-y-3 border-t border-night-line p-3 sm:p-4">
        {messages.length < 3 && <SuggestionChips items={supportBusiness.suggestions} onPick={send} disabled={busy} />}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            send(input);
          }}
          className="flex items-center gap-2"
        >
          <label htmlFor="support-input" className="sr-only">
            Message the clinic assistant
          </label>
          <input
            id="support-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            maxLength={500}
            autoComplete="off"
            placeholder="Ask about hours, prices, insurance…"
            className="min-h-11 flex-1 rounded-full border border-white/10 bg-night px-4 text-[0.95rem] text-fog placeholder:text-fog-2/70 focus:border-signal focus:outline-none"
          />
          <button
            type="submit"
            disabled={busy || !input.trim()}
            className="grid size-11 shrink-0 place-items-center rounded-full bg-signal text-night transition-opacity disabled:opacity-40"
            aria-label="Send"
          >
            <ArrowUp aria-hidden className="size-5" />
          </button>
        </form>
      </div>
    </div>
  );
}
