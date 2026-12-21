"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Mic, Phone, Square, Volume2 } from "lucide-react";
import { supportBusiness } from "@/content/demo-data";
import { DemoError, EngineBadge, postJson, TypingDots, type Engine } from "./shared";

type Turn = { role: "user" | "assistant"; content: string };
type Res = { transcript?: string; engine: Engine; model?: string; reply: string };

const MAX_SECONDS = 20;

const noop = () => () => {};
const canRecord = () => "MediaRecorder" in window && !!navigator.mediaDevices?.getUserMedia;

export function VoiceDemo() {
  const [state, setState] = useState<"idle" | "recording" | "thinking" | "speaking">("idle");
  const [turns, setTurns] = useState<Turn[]>([]);
  const [error, setError] = useState("");
  const [engine, setEngine] = useState<{ engine: Engine; model?: string } | null>(null);
  const [seconds, setSeconds] = useState(0);
  const [typed, setTyped] = useState("");
  const supported = useSyncExternalStore(noop, canRecord, () => true);
  const recorder = useRef<MediaRecorder | null>(null);
  const chunks = useRef<Blob[]>([]);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const audioEl = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearInterval(timer.current);
      recorder.current?.stream.getTracks().forEach((t) => t.stop());
      window.speechSynthesis?.cancel();
    };
  }, []);

  const speakText = async (text: string) => {
    setState("speaking");
    try {
      const res = await fetch("/api/demo/speak", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text }) });
      if (res.status === 200) {
        const url = URL.createObjectURL(await res.blob());
        const a = new Audio(url);
        audioEl.current = a;
        a.onended = () => {
          URL.revokeObjectURL(url);
          setState("idle");
        };
        await a.play();
        return;
      }
    } catch {
      /* fall through to the browser voice */
    }
    if ("speechSynthesis" in window) {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "en-US";
      u.rate = 1.03;
      u.onend = () => setState("idle");
      u.onerror = () => setState("idle");
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(u);
    } else {
      setState("idle");
    }
  };

  const handle = (res: Res, userText: string) => {
    setEngine({ engine: res.engine, model: res.model });
    setTurns((t) => [...t, { role: "user", content: userText }, { role: "assistant", content: res.reply }]);
    speakText(res.reply);
  };

  const start = async () => {
    setError("");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mime = ["audio/webm;codecs=opus", "audio/webm", "audio/mp4", "audio/ogg"].find((m) => MediaRecorder.isTypeSupported(m));
      const rec = new MediaRecorder(stream, mime ? { mimeType: mime } : undefined);
      chunks.current = [];
      rec.ondataavailable = (e) => e.data.size && chunks.current.push(e.data);
      rec.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        send(new Blob(chunks.current, { type: rec.mimeType || "audio/webm" }));
      };
      recorder.current = rec;
      rec.start();
      setSeconds(0);
      setState("recording");
      timer.current = setInterval(() => {
        setSeconds((s) => {
          if (s + 1 >= MAX_SECONDS) stop();
          return s + 1;
        });
      }, 1000);
    } catch {
      setError("Microphone access was blocked. Allow it in your browser, or type your question below.");
    }
  };

  const stop = () => {
    if (timer.current) clearInterval(timer.current);
    timer.current = null;
    if (recorder.current?.state === "recording") recorder.current.stop();
  };

  const send = async (blob: Blob) => {
    setState("thinking");
    const form = new FormData();
    form.append("audio", blob, "speech");
    form.append("history", JSON.stringify(turns.slice(-6)));
    try {
      const res = await fetch("/api/demo/voice", { method: "POST", body: form });
      const data = (await res.json()) as Res & { error?: string };
      if (!res.ok) throw new Error(data.error ?? "Something went wrong.");
      handle(data, data.transcript ?? "");
    } catch (e) {
      setError((e as Error).message);
      setState("idle");
    }
  };

  const sendTyped = async () => {
    const text = typed.trim();
    if (!text || state !== "idle") return;
    setTyped("");
    setError("");
    setState("thinking");
    try {
      const res = await postJson<Res>("/api/demo/support", { messages: [...turns.slice(-6), { role: "user", content: text }] });
      handle(res, text);
    } catch (e) {
      setError((e as Error).message);
      setState("idle");
    }
  };

  const stopSpeaking = () => {
    window.speechSynthesis?.cancel();
    audioEl.current?.pause();
    setState("idle");
  };

  const label =
    state === "recording" ? `Listening… ${seconds}s (tap to stop)` : state === "thinking" ? "Transcribing and thinking…" : state === "speaking" ? "Speaking (tap to stop)" : "Tap and ask a question";

  return (
    <div className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="flex flex-col items-center justify-center rounded-2xl border border-night-line bg-night-2 px-4 py-10 text-center">
        <p className="flex items-center gap-2 font-mono text-[0.68rem] text-fog-2">
          <Phone aria-hidden className="size-3.5" /> {supportBusiness.name} · phone line ({supportBusiness.note.toLowerCase()})
        </p>
        <button
          type="button"
          disabled={!supported || state === "thinking"}
          onClick={state === "recording" ? stop : state === "speaking" ? stopSpeaking : start}
          aria-label={label}
          className={`relative mt-8 grid size-28 place-items-center rounded-full transition-transform duration-300 active:scale-95 disabled:opacity-50 ${
            state === "recording" ? "bg-[#ff6b5b] text-night" : "bg-signal text-night"
          }`}
        >
          {state === "recording" && <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-[#ff6b5b]/40 motion-reduce:animate-none" />}
          {state === "recording" ? (
            <Square aria-hidden className="relative size-8 fill-current" />
          ) : state === "speaking" ? (
            <Volume2 aria-hidden className="size-9" />
          ) : state === "thinking" ? (
            <TypingDots />
          ) : (
            <Mic aria-hidden className="size-9" />
          )}
        </button>
        <p className="mt-5 text-sm text-fog" aria-live="polite">
          {supported ? label : "Voice recording isn't supported in this browser. Type below instead."}
        </p>
        <p className="mt-2 max-w-xs text-xs text-fog-2">Try: &ldquo;What time do you close on Saturday?&rdquo; Up to {MAX_SECONDS} seconds. Audio isn&apos;t stored.</p>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendTyped();
          }}
          className="mt-6 flex w-full max-w-sm gap-2"
        >
          <label htmlFor="voice-typed" className="sr-only">
            Or type a question
          </label>
          <input
            id="voice-typed"
            value={typed}
            onChange={(e) => setTyped(e.target.value)}
            maxLength={300}
            placeholder="…or type it"
            className="min-h-11 flex-1 rounded-full border border-white/10 bg-night px-4 text-sm text-fog placeholder:text-fog-2/70 focus:border-signal focus:outline-none"
          />
          <button type="submit" disabled={!typed.trim() || state !== "idle"} className="min-h-11 rounded-full border border-white/20 px-4 text-sm disabled:opacity-40">
            Ask
          </button>
        </form>
      </div>

      <div className="flex min-h-[22rem] flex-col rounded-2xl border border-night-line bg-night-2">
        <div className="flex items-center justify-between border-b border-night-line px-4 py-3">
          <p className="text-sm font-medium">Call transcript</p>
          <EngineBadge engine={engine?.engine ?? null} model={engine?.model} />
        </div>
        <div className="flex-1 space-y-3 overflow-y-auto p-4 text-[0.9rem]">
          {!turns.length && (
            <p className="leading-relaxed text-fog-2">
              Pipeline: your voice → <span className="text-fog">Whisper</span> speech-to-text → the same grounded clinic assistant → spoken reply. In production this
              runs on a real phone number through a telephony provider such as Twilio.
            </p>
          )}
          {turns.map((t, i) => (
            <p key={i}>
              <span className={`font-mono text-[0.7rem] ${t.role === "user" ? "text-fog-2" : "text-signal"}`}>{t.role === "user" ? "CALLER" : "AGENT"} · </span>
              {t.content}
            </p>
          ))}
          {error && <DemoError message={error} />}
        </div>
      </div>
    </div>
  );
}
