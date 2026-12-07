import { loadFont as loadGeist } from "@remotion/google-fonts/Geist";
import { loadFont as loadMono } from "@remotion/google-fonts/GeistMono";
import { loadFont as loadSerif } from "@remotion/google-fonts/InstrumentSerif";
import type { CSSProperties, ReactNode } from "react";
import { AbsoluteFill, Audio, Easing, interpolate, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

import timeline from "./timeline.json";

/**
 * Intro for the website and LinkedIn: Inaam's own voice-over, original motion graphics, no stock footage.
 * Scene timings and captions come from timeline.json, which `python scripts/audio.py voice` builds from the
 * recorded lines, so every beat lands on the word that triggers it. Captions are burned in (most people
 * watch muted) and the same cues are written to public/video/intro.vtt and .srt.
 */

const { fontFamily: sans } = loadGeist("normal", { weights: ["400", "500", "600"], subsets: ["latin"] });
const { fontFamily: mono } = loadMono("normal", { weights: ["400"], subsets: ["latin"] });
const { fontFamily: serif } = loadSerif("normal", { weights: ["400"], subsets: ["latin"] });
loadSerif("italic", { weights: ["400"], subsets: ["latin"] });

export const FPS = timeline.fps;
const s = (sec: number) => Math.round(sec * FPS);

const C = {
  night: "#0e0f12",
  night2: "#17191e",
  line: "rgba(255,255,255,0.1)",
  fog: "#edebe5",
  fog2: "#a4a29b",
  signal: "#c8f03c",
  paper: "#f4f2ed",
  ink: "#121214",
};

export const SCENES = timeline.scenes;
const CUES = timeline.cues;
export const INTRO_FRAMES = s(timeline.total);

/** Frame (relative to its scene) at which caption chunk `chunk` of voice line `line` starts. */
const beat = (line: number, chunk: number) => {
  const c = CUES.find((q) => q.line === line && q.chunk === chunk);
  if (!c) throw new Error(`no cue ${line}.${chunk}`);
  return s(c.start - SCENES[line].from);
};

/* ───────────── helpers ───────────── */

const useEnter = (delay = 0, damping = 200) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - delay, fps, config: { damping, mass: 0.9 } });
};

function Rise({ delay = 0, children, style, distance = 40 }: { delay?: number; children: ReactNode; style?: CSSProperties; distance?: number }) {
  const p = useEnter(delay);
  return <div style={{ opacity: p, transform: `translateY(${(1 - p) * distance}px)`, ...style }}>{children}</div>;
}

/** Line reveal through a mask, like the website's SplitText headings. */
function MaskLine({ delay = 0, children, style }: { delay?: number; children: ReactNode; style?: CSSProperties }) {
  const p = useEnter(delay, 26);
  return (
    <div style={{ overflow: "hidden", paddingBottom: "0.08em" }}>
      <div style={{ transform: `translateY(${(1 - Math.min(p, 1)) * 110}%)`, ...style }}>{children}</div>
    </div>
  );
}

/** Fades a whole scene out over its last 12 frames. */
function SceneFade({ dur, children }: { dur: number; children: ReactNode }) {
  const frame = useCurrentFrame();
  const out = interpolate(frame, [s(dur) - 12, s(dur)], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const scale = interpolate(frame, [0, s(dur)], [1.0, 1.025]);
  return <AbsoluteFill style={{ opacity: out, transform: `scale(${scale})` }}>{children}</AbsoluteFill>;
}

function Backdrop() {
  const frame = useCurrentFrame();
  const x = interpolate(frame, [0, INTRO_FRAMES], [62, 38]);
  const y = interpolate(frame, [0, INTRO_FRAMES], [30, 60]);
  return (
    <AbsoluteFill style={{ background: C.night }}>
      <AbsoluteFill
        style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.07) 1px, transparent 0)",
          backgroundSize: "28px 28px",
          maskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
        }}
      />
      <AbsoluteFill style={{ background: `radial-gradient(circle at ${x}% ${y}%, rgba(200,240,60,0.16), transparent 45%)` }} />
    </AbsoluteFill>
  );
}

function Captions() {
  const frame = useCurrentFrame();
  const { width } = useVideoConfig();
  const t = frame / FPS;
  const k = CUES.findIndex((c) => t >= c.start && t < c.end);
  if (k < 0) return null;
  const cue = CUES[k];
  // fade only where a line starts or ends; chunks within a line switch instantly
  const joinedBefore = k > 0 && CUES[k - 1].end === cue.start;
  const joinedAfter = k < CUES.length - 1 && CUES[k + 1].start === cue.end;
  const fin = joinedBefore ? 1 : interpolate(t, [cue.start, cue.start + 0.15], [0, 1], { extrapolateRight: "clamp" });
  const fout = joinedAfter ? 1 : interpolate(t, [cue.end - 0.2, cue.end], [1, 0], { extrapolateLeft: "clamp" });
  const op = Math.min(fin, fout);
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: width > 1200 ? 56 : 48 }}>
      <div
        style={{
          opacity: op,
          maxWidth: width > 1200 ? 1300 : 940,
          textAlign: "center",
          fontFamily: sans,
          fontSize: width > 1200 ? 34 : 32,
          lineHeight: 1.35,
          color: C.fog,
          background: "rgba(14,15,18,0.72)",
          padding: "12px 24px",
          borderRadius: 14,
        }}
      >
        {cue.text}
      </div>
    </AbsoluteFill>
  );
}

/** InaamDevs logo (same geometry as src/components/brand/Logo.tsx), lime tile for the dark video. */
function Brand({ size = 1 }: { size?: number }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 16 * size }}>
      <svg width={64 * size} height={64 * size} viewBox="0 0 64 64">
        <rect width="64" height="64" rx="16" fill={C.signal} />
        <g transform="translate(3.25 1.25)">
          <path d="M14.5 23.5 24 32.5l-9.5 9" fill="none" stroke={C.ink} strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="31.5" y="27.5" width="9" height="21.5" rx="4.5" fill={C.ink} />
          <circle cx="36" cy="17.5" r="5.5" fill={C.ink} />
        </g>
      </svg>
      <div style={{ fontFamily: sans, fontWeight: 600, fontSize: 40 * size, color: C.fog, letterSpacing: "-0.03em" }}>
        Inaam<span style={{ fontFamily: serif, fontStyle: "italic", fontWeight: 400, fontSize: 45 * size, letterSpacing: 0 }}>Devs</span>
      </div>
    </div>
  );
}

/* ───────────── scenes ───────────── */

/** Scene 1: the problem first, then who fixes it. Switches on "I'm Inaam". */
function S1Hook() {
  const { width } = useVideoConfig();
  const big = width > 1200;
  const frame = useCurrentFrame();
  const name = beat(0, 2);
  const problems = [
    { text: "Slow replies lose customers.", tag: "09:14 → 16:52", at: beat(0, 0) },
    { text: "Repetitive work eats your day.", tag: "×40 / day", at: beat(0, 1) },
  ];
  const outA = interpolate(frame, [name - 10, name], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <SceneFade dur={SCENES[0].dur}>
      {frame < name && (
        <AbsoluteFill style={{ justifyContent: "center", padding: big ? "0 160px 80px" : "0 80px 120px", gap: 30, opacity: outA }}>
          {problems.map((l) => (
            <Rise key={l.text} delay={l.at} distance={30}>
              <div style={{ display: "flex", alignItems: "baseline", gap: 28, flexWrap: "wrap" }}>
                <span style={{ fontFamily: serif, fontSize: big ? 104 : 76, color: C.fog, letterSpacing: "-0.02em", lineHeight: 1.05 }}>{l.text}</span>
                <span style={{ fontFamily: mono, fontSize: 24, color: C.signal, border: `1px solid ${C.line}`, padding: "6px 14px", borderRadius: 999 }}>{l.tag}</span>
              </div>
            </Rise>
          ))}
        </AbsoluteFill>
      )}
      <Sequence from={name - 4} layout="none">
        <AbsoluteFill style={{ justifyContent: "center", padding: big ? "0 160px 80px" : "0 90px 120px" }}>
          <Rise delay={0}>
            <Brand />
          </Rise>
          <div style={{ marginTop: 50, fontFamily: serif, fontSize: big ? 132 : 100, lineHeight: 1, color: C.fog, letterSpacing: "-0.02em" }}>
            <MaskLine delay={10}>I build AI that</MaskLine>
            <MaskLine delay={30} style={{ fontStyle: "italic", color: C.signal }}>
              fixes both.
            </MaskLine>
          </div>
          <Rise delay={44} style={{ marginTop: 40 }}>
            <span style={{ fontFamily: mono, fontSize: big ? 26 : 22, color: C.fog2, letterSpacing: "0.06em", textTransform: "uppercase" }}>
              Chatbots · AI agents · AI software · Websites
            </span>
          </Rise>
        </AbsoluteFill>
      </Sequence>
    </SceneFade>
  );
}

function Bubble({ who, children, delay, accent = false }: { who: "user" | "bot"; children: ReactNode; delay: number; accent?: boolean }) {
  return (
    <Rise delay={delay} distance={24} style={{ display: "flex", justifyContent: who === "user" ? "flex-end" : "flex-start" }}>
      <div
        style={{
          maxWidth: "78%",
          padding: "20px 26px",
          borderRadius: 26,
          fontFamily: sans,
          fontSize: 30,
          lineHeight: 1.4,
          background: accent ? C.signal : "rgba(255,255,255,0.07)",
          color: accent ? C.ink : C.fog,
          borderBottomRightRadius: who === "user" ? 6 : 26,
          borderBottomLeftRadius: who === "bot" ? 6 : 26,
        }}
      >
        {children}
      </div>
    </Rise>
  );
}

function Typing({ from, to }: { from: number; to: number }) {
  const frame = useCurrentFrame();
  if (frame < from || frame > to) return null;
  return (
    <div style={{ display: "flex", gap: 8, padding: "18px 26px", background: "rgba(255,255,255,0.07)", borderRadius: 26, width: 110 }}>
      {[0, 1, 2].map((i) => (
        <div key={i} style={{ width: 12, height: 12, borderRadius: 99, background: C.fog2, opacity: 0.35 + 0.65 * Math.abs(Math.sin((frame - i * 5) / 6)) }} />
      ))}
    </div>
  );
}

function Window({ title, children, style, gap = 22 }: { title: string; children: ReactNode; style?: CSSProperties; gap?: number }) {
  return (
    <div style={{ background: C.night2, border: `1px solid ${C.line}`, borderRadius: 30, overflow: "hidden", boxShadow: "0 60px 120px -40px rgba(0,0,0,0.7)", ...style }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "20px 28px", borderBottom: `1px solid ${C.line}` }}>
        <div style={{ display: "flex", gap: 10 }}>
          {[0, 1, 2].map((i) => (
            <div key={i} style={{ width: 14, height: 14, borderRadius: 99, background: "rgba(255,255,255,0.15)" }} />
          ))}
        </div>
        <span style={{ fontFamily: mono, fontSize: 20, color: C.fog2 }}>{title}</span>
      </div>
      <div style={{ padding: gap < 22 ? 26 : 34, display: "flex", flexDirection: "column", gap }}>{children}</div>
    </div>
  );
}

function S2Chatbot() {
  const { width } = useVideoConfig();
  const big = width > 1200;
  const chip = useEnter(118);
  return (
    <SceneFade dur={SCENES[1].dur}>
      <AbsoluteFill style={{ flexDirection: big ? "row" : "column", alignItems: "center", justifyContent: "center", gap: big ? 90 : 40, padding: big ? "0 140px 120px" : "60px 70px 160px" }}>
        <div style={{ flex: big ? "0 0 560px" : undefined }}>
          <Rise delay={4}>
            <span style={{ fontFamily: mono, fontSize: 24, color: C.signal, textTransform: "uppercase", letterSpacing: "0.08em" }}>01 · AI chatbots</span>
          </Rise>
          <div style={{ marginTop: 24, fontFamily: serif, fontSize: big ? 84 : 64, lineHeight: 1.02, color: C.fog }}>
            <MaskLine delay={10}>Answers from</MaskLine>
            <MaskLine delay={16} style={{ fontStyle: "italic" }}>
              your documents.
            </MaskLine>
          </div>
        </div>
        <Window title="knowledge-assistant · handbook.pdf" style={{ width: big ? 900 : 940 }}>
          <Bubble who="user" delay={30} accent>
            Can I expense a client dinner?
          </Bubble>
          <Typing from={48} to={78} />
          <Bubble who="bot" delay={80}>
            Yes, client meals are reimbursed up to $60 per person, including tax and tip. Add the client&apos;s name and company to the claim.
          </Bubble>
          <div style={{ display: "flex", gap: 14, opacity: chip, transform: `translateY(${(1 - chip) * 12}px)` }}>
            <span style={{ fontFamily: mono, fontSize: 22, color: C.ink, background: C.signal, padding: "6px 14px", borderRadius: 10 }}>source · §4.1 Expenses</span>
            <span style={{ fontFamily: mono, fontSize: 22, color: C.fog2, border: `1px solid ${C.line}`, padding: "6px 14px", borderRadius: 10 }}>24/7</span>
          </div>
        </Window>
      </AbsoluteFill>
    </SceneFade>
  );
}

function Step({ i, tool, out, delay }: { i: number; tool: string; out: string; delay: number }) {
  const p = useEnter(delay);
  const frame = useCurrentFrame();
  const bar = interpolate(frame, [delay, delay + 16], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) });
  const check = spring({ frame: frame - delay - 16, fps: FPS, config: { damping: 10, stiffness: 200 } });
  return (
    <div
      style={{
        opacity: p,
        transform: `translateY(${(1 - p) * 18}px)`,
        position: "relative",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        gap: 22,
        border: `1px solid ${C.line}`,
        borderRadius: 18,
        padding: "10px 22px",
        background: C.night,
      }}
    >
      <div style={{ position: "absolute", inset: 0, background: "rgba(200,240,60,0.07)", transformOrigin: "left", transform: `scaleX(${bar})` }} />
      <span style={{ position: "relative", fontFamily: mono, fontSize: 20, color: C.fog2 }}>0{i + 1}</span>
      <div style={{ position: "relative", flex: 1 }}>
        <div style={{ fontFamily: mono, fontSize: 25, color: C.signal }}>{tool}()</div>
        <div style={{ fontFamily: sans, fontSize: 22, color: C.fog2, marginTop: 2 }}>{out}</div>
      </div>
      <div
        style={{
          position: "relative",
          width: 38,
          height: 38,
          borderRadius: 99,
          background: C.signal,
          color: C.ink,
          display: "grid",
          placeItems: "center",
          fontSize: 24,
          fontWeight: 700,
          transform: `scale(${Math.max(0, check)})`,
          fontFamily: sans,
        }}
      >
        ✓
      </div>
    </div>
  );
}

function S3Agent() {
  const { width } = useVideoConfig();
  const big = width > 1200;
  const steps = [
    { tool: "extract_lead_fields", out: "Sarah · Fernway Clinics · $3–5k · before March" },
    { tool: "score_lead", out: "92 / 100 → hot" },
    { tool: "crm.upsert_contact", out: "record created" },
    { tool: "draft_follow_up", out: "reply drafted, awaiting approval" },
    { tool: "notify.whatsapp", out: "hot lead sent to you" },
  ];
  return (
    <SceneFade dur={SCENES[2].dur}>
      <AbsoluteFill style={{ flexDirection: big ? "row" : "column", alignItems: "center", justifyContent: "center", gap: big ? 90 : 34, padding: big ? "0 140px 150px" : "50px 70px 170px" }}>
        <div style={{ flex: big ? "0 0 560px" : undefined }}>
          <Rise delay={4}>
            <span style={{ fontFamily: mono, fontSize: 24, color: C.signal, textTransform: "uppercase", letterSpacing: "0.08em" }}>02 · AI agents</span>
          </Rise>
          <div style={{ marginTop: 24, fontFamily: serif, fontSize: big ? 84 : 64, lineHeight: 1.02, color: C.fog }}>
            <MaskLine delay={10}>Agents that</MaskLine>
            <MaskLine delay={16} style={{ fontStyle: "italic", color: C.signal }}>
              take action.
            </MaskLine>
          </div>
        </div>
        <Window title="agent run · lead-qualification" gap={12} style={{ width: big ? 900 : 940 }}>
          {big && <Rise delay={22} distance={16}>
            <div style={{ fontFamily: sans, fontSize: 25, color: C.fog, background: "rgba(255,255,255,0.06)", borderRadius: 18, padding: "16px 22px", lineHeight: 1.4 }}>
              <span style={{ fontFamily: mono, fontSize: 19, color: C.fog2 }}>NEW ENQUIRY · website form</span>
              <br />
              &ldquo;Our front desk answers the same questions all day. Budget $3–5k, live before March.&rdquo;
            </div>
          </Rise>}
          {steps.map((st, i) => (
            <Step key={st.tool} i={i} {...st} delay={44 + i * 26} />
          ))}
        </Window>
      </AbsoluteFill>
    </SceneFade>
  );
}

function Flow({ items, from }: { items: string[]; from: number }) {
  return (
    <>
      {items.map((t, i) => (
        <Step key={t} i={i} tool={t.split(" · ")[0]} out={t.split(" · ")[1]} delay={from + i * 16} />
      ))}
    </>
  );
}

function Browser({ from }: { from: number }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const toast = spring({ frame: frame - from - 64, fps, config: { damping: 14 } });
  const press = interpolate(frame, [from + 50, from + 56, from + 62], [1, 0.94, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const bar = (w: number, h = 18, c = "rgba(255,255,255,0.12)") => <div style={{ width: w, height: h, borderRadius: 8, background: c }} />;
  return (
    <div style={{ position: "relative", display: "flex", flexDirection: "column", gap: 16 }}>
      <Rise delay={from} distance={16}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <div style={{ width: 26, height: 26, borderRadius: 99, background: C.signal }} />
            {bar(110, 14)}
          </div>
          <div style={{ display: "flex", gap: 14 }}>{[70, 70, 70].map((w, i) => <div key={i}>{bar(w, 12, "rgba(255,255,255,0.08)")}</div>)}</div>
        </div>
      </Rise>
      <Rise delay={from + 8} distance={16}>
        <div style={{ fontFamily: serif, fontSize: 52, lineHeight: 1.02, color: C.fog, marginTop: 14 }}>
          Your business,<br />
          <span style={{ fontStyle: "italic", color: C.signal }}>open all night.</span>
        </div>
      </Rise>
      <Rise delay={from + 16} distance={16}>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {bar(420, 14, "rgba(255,255,255,0.08)")}
          {bar(340, 14, "rgba(255,255,255,0.08)")}
        </div>
      </Rise>
      <Rise delay={from + 26} distance={16}>
        <div
          style={{
            display: "inline-flex",
            transform: `scale(${press})`,
            transformOrigin: "left center",
            background: C.signal,
            color: C.ink,
            fontFamily: sans,
            fontWeight: 600,
            fontSize: 24,
            padding: "14px 26px",
            borderRadius: 999,
          }}
        >
          Send an enquiry →
        </div>
      </Rise>
      <div
        style={{
          position: "absolute",
          right: 0,
          bottom: 0,
          opacity: Math.min(1, toast),
          transform: `translateY(${(1 - toast) * 20}px)`,
          display: "flex",
          alignItems: "center",
          gap: 12,
          background: C.fog,
          color: C.ink,
          fontFamily: sans,
          fontSize: 22,
          padding: "12px 18px",
          borderRadius: 16,
          boxShadow: "0 20px 40px -10px rgba(0,0,0,0.5)",
        }}
      >
        <span style={{ width: 28, height: 28, borderRadius: 99, background: C.signal, display: "grid", placeItems: "center", fontWeight: 700 }}>✓</span>
        New enquiry received
      </div>
    </div>
  );
}

/** Scene 4: custom AI software, then websites ("Need something bigger?"). */
function S4Build() {
  const { width } = useVideoConfig();
  const big = width > 1200;
  const frame = useCurrentFrame();
  const sw = beat(3, 1);
  const web = beat(3, 2);
  const flow = [
    "intake · invoices, forms, emails",
    "ai_extract · fields checked against rules",
    "review_queue · only the unclear ones",
    "sync · sent to your system",
  ];
  const label = (n: string, t: string, delay: number) => (
    <Rise delay={delay}>
      <span style={{ fontFamily: mono, fontSize: 24, color: C.signal, textTransform: "uppercase", letterSpacing: "0.08em" }}>
        {n} · {t}
      </span>
    </Rise>
  );
  const software = (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      {label("03", "Custom AI software", sw - 6)}
      <Rise delay={sw} distance={24}>
        <Window title="your-workflow.app" gap={10}>
          <Flow items={flow} from={sw + 10} />
        </Window>
      </Rise>
    </div>
  );
  const website = (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      {label("04", "Websites", web - 6)}
      <Rise delay={web} distance={24}>
        <Window title="yourbusiness.com" gap={0}>
          <Browser from={web + 4} />
        </Window>
      </Rise>
    </div>
  );
  // Square: one panel at a time, crossfading on "websites".
  const swap = interpolate(frame, [web - 10, web], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <SceneFade dur={SCENES[3].dur}>
      <AbsoluteFill style={{ justifyContent: "center", padding: big ? "0 120px 150px" : "40px 70px 190px", gap: big ? 40 : 30 }}>
        <div style={{ fontFamily: serif, fontSize: big ? 92 : 76, lineHeight: 1, color: C.fog, letterSpacing: "-0.02em" }}>
          <MaskLine delay={6}>
            Need something <span style={{ fontStyle: "italic", color: C.signal }}>bigger?</span>
          </MaskLine>
        </div>
        {big ? (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40, alignItems: "start" }}>
            {software}
            {website}
          </div>
        ) : (
          <div style={{ position: "relative", height: 560 }}>
            {frame < web && <div style={{ position: "absolute", inset: 0, opacity: swap }}>{software}</div>}
            <div style={{ position: "absolute", inset: 0 }}>{website}</div>
          </div>
        )}
      </AbsoluteFill>
    </SceneFade>
  );
}

function S5Approach() {
  const { width } = useVideoConfig();
  const big = width > 1200;
  const pillars = [
    { n: "01", t: "Problem first", d: "We start where your business loses time.", at: beat(4, 0) + 20 },
    { n: "02", t: "Built for your tools", d: "Website, WhatsApp, CRM, your systems.", at: beat(4, 1) },
    { n: "03", t: "Tested before launch", d: "Checked on real cases, not demos.", at: beat(4, 1) + 30 },
  ];
  return (
    <SceneFade dur={SCENES[4].dur}>
      <AbsoluteFill style={{ justifyContent: "center", padding: big ? "0 140px 110px" : "0 70px 150px" }}>
        <Rise delay={2}>
          <span style={{ fontFamily: mono, fontSize: 24, color: C.signal, textTransform: "uppercase", letterSpacing: "0.08em" }}>How I work</span>
        </Rise>
        <div style={{ display: "flex", flexDirection: big ? "row" : "column", gap: big ? 30 : 20, marginTop: 36 }}>
          {pillars.map((p) => (
            <Rise key={p.t} delay={p.at} style={{ flex: 1 }}>
              <div style={{ border: `1px solid ${C.line}`, borderRadius: 28, padding: big ? 40 : 30, background: C.night2, height: "100%" }}>
                <div style={{ fontFamily: mono, fontSize: 22, color: C.signal }}>{p.n}</div>
                <div style={{ fontFamily: serif, fontSize: big ? 58 : 50, color: C.fog, marginTop: 18, lineHeight: 1.05 }}>{p.t}</div>
                <div style={{ fontFamily: sans, fontSize: 27, color: C.fog2, marginTop: 14 }}>{p.d}</div>
              </div>
            </Rise>
          ))}
        </div>
      </AbsoluteFill>
    </SceneFade>
  );
}

function S6Cta() {
  const { width } = useVideoConfig();
  const big = width > 1200;
  const frame = useCurrentFrame();
  const glow = interpolate(frame, [0, s(SCENES[5].dur)], [0.6, 1]);
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", textAlign: "center", padding: big ? "0 160px 110px" : "0 70px 150px" }}>
      <Rise delay={4}>
        <Brand size={0.9} />
      </Rise>
      <div style={{ marginTop: 44, fontFamily: serif, fontSize: big ? 118 : 84, lineHeight: 1, color: C.fog, letterSpacing: "-0.02em" }}>
        <MaskLine delay={12}>Tell me where your</MaskLine>
        <MaskLine delay={19} style={{ fontStyle: "italic", color: C.signal }}>
          business loses time.
        </MaskLine>
      </div>
      <Rise delay={beat(5, 1)} style={{ marginTop: 54 }}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 16,
            background: C.signal,
            color: C.ink,
            borderRadius: 999,
            padding: "22px 44px",
            fontFamily: sans,
            fontWeight: 600,
            fontSize: 36,
            boxShadow: `0 0 ${80 * glow}px rgba(200,240,60,${0.25 * glow})`,
          }}
        >
          Discuss your project →
        </div>
      </Rise>
      <Rise delay={beat(5, 1) + 16} style={{ marginTop: 34 }}>
        <span style={{ fontFamily: mono, fontSize: 24, color: C.fog2 }}>LinkedIn · in/inaamallah  ·  WhatsApp +92 331 372 5487</span>
      </Rise>
    </AbsoluteFill>
  );
}

export const Intro = () => {
  const scenes = [S1Hook, S2Chatbot, S3Agent, S4Build, S5Approach, S6Cta];
  return (
    <AbsoluteFill style={{ background: C.night }}>
      {/* Voice-over + original music (ducked under the voice), mixed by scripts/audio.py. */}
      <Audio src={staticFile("soundtrack.wav")} />
      <Backdrop />
      {SCENES.map((sc, i) => {
        const Scene = scenes[i];
        return (
          <Sequence key={i} from={s(sc.from)} durationInFrames={s(sc.dur)}>
            <Scene />
          </Sequence>
        );
      })}
      <Captions />
    </AbsoluteFill>
  );
};
