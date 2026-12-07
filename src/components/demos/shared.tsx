"use client";

import { Cpu, FileCode } from "lucide-react";

export type Engine = "live" | "scripted";

export async function postJson<T>(url: string, body: unknown, signal?: AbortSignal): Promise<T> {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    signal,
  });
  const data = (await res.json().catch(() => ({}))) as T & { error?: string };
  if (!res.ok) throw new Error(data.error ?? "Something went wrong. Please try again.");
  return data;
}

export function EngineBadge({ engine, model }: { engine: Engine | null; model?: string }) {
  if (!engine) {
    return <span className="font-mono text-[0.68rem] text-fog-2">waiting for your first message</span>;
  }
  return engine === "live" ? (
    <span className="inline-flex items-center gap-1.5 font-mono text-[0.68rem] text-signal" title={model}>
      <Cpu aria-hidden className="size-3.5" /> live AI{model ? ` · ${model.split("/").pop()}` : ""}
    </span>
  ) : (
    <span
      className="inline-flex items-center gap-1.5 font-mono text-[0.68rem] text-[#f3c98b]"
      title="The live AI is busy or unavailable, so this answer came from the rule-based fallback."
    >
      <FileCode aria-hidden className="size-3.5" /> scripted fallback
    </span>
  );
}

export function TypingDots() {
  return (
    <span className="inline-flex items-center gap-1" aria-label="Thinking">
      <span className="typing-dot size-1.5 rounded-full bg-current" />
      <span className="typing-dot size-1.5 rounded-full bg-current" />
      <span className="typing-dot size-1.5 rounded-full bg-current" />
    </span>
  );
}

export function DemoError({ message }: { message: string }) {
  return (
    <p role="alert" className="rounded-xl border border-[#f3c98b]/30 bg-[#f3c98b]/10 px-4 py-3 text-sm text-[#f3c98b]">
      {message}
    </p>
  );
}

export function SuggestionChips({ items, onPick, disabled }: { items: string[]; onPick: (s: string) => void; disabled?: boolean }) {
  return (
    <div className="scrollbar-none -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
      {items.map((s) => (
        <button
          key={s}
          type="button"
          disabled={disabled}
          onClick={() => onPick(s)}
          className="shrink-0 rounded-full border border-white/15 px-3 py-1.5 text-[0.82rem] text-fog-2 transition-colors hover:border-signal hover:text-fog disabled:opacity-40"
        >
          {s}
        </button>
      ))}
    </div>
  );
}
