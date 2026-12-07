/**
 * Composes the intro's background music from scratch (pure synthesis, no samples), so it is
 * original and royalty-free. Output: video/public/music.wav (48 kHz, 16-bit stereo).
 *
 * The arrangement follows the scenes in src/timeline.json (written by `python scripts/audio.py voice`), 100 BPM:
 *   scene 1        problem + intro   warm pad, then bass and a quiet arpeggio
 *   scenes 2–5     the four services and the approach   + soft kick and shaker, brighter arpeggio
 *   scene 6        CTA               drums drop out, resolves to C major, fades out
 * The final mix (ducking under the voice) happens in `python scripts/audio.py mix`.
 *
 * Run: node scripts/make-music.mjs
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const timeline = JSON.parse(readFileSync(join(here, "..", "src", "timeline.json"), "utf8"));
const SC = timeline.scenes.map((s) => s.from);
const END = SC[SC.length - 1]; // CTA: resolve to C major

const SR = 48000;
const DUR = timeline.total;
const N = Math.ceil(SR * DUR);
const BPM = 100;
const BEAT = 60 / BPM;
const L = new Float32Array(N);
const R = new Float32Array(N);

const hz = (midi) => 440 * 2 ** ((midi - 69) / 12);
const clamp01 = (x) => Math.max(0, Math.min(1, x));
const smooth = (a, b, t) => { const x = clamp01((t - a) / (b - a)); return x * x * (3 - 2 * x); };

// Seeded noise so every render is identical.
let seed = 7;
const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296) * 2 - 1;

// Chords (MIDI notes), 2 bars each = 4.8 s.  Am9 · Fmaj7 · C(add9) · G6, last one held: Cmaj9.
const A = [45, 57, 60, 64, 67, 71];
const F = [41, 57, 60, 64, 65, 69];
const Cc = [48, 55, 60, 62, 64, 67];
const G = [43, 55, 59, 62, 64, 67];
const CEND = [48, 55, 59, 62, 64, 67];
const CHORD_LEN = BEAT * 8;
const prog = [A, F, Cc, G, A, F, Cc, G];
const chordAt = (t) => (t >= END ? CEND : prog[Math.floor(t / CHORD_LEN) % prog.length]);

// Section levels over time.
const level = {
  pad: (t) => smooth(0, 2.5, t) * (1 - 0.25 * smooth(SC[1], SC[1] + 2, t)),
  bass: (t) => smooth(4, 5.5, t),
  arp: (t) => smooth(4.5, 7, t) * (0.6 + 0.4 * smooth(SC[1], SC[1] + 1, t)) * (1 - 0.6 * smooth(END, END + 2, t)),
  drums: (t) => smooth(SC[1] - 0.4, SC[1] + 0.2, t) * (1 - smooth(END - 0.6, END + 0.2, t)),
  master: (t) => smooth(0, 0.8, t) * (1 - smooth(DUR - 3.4, DUR - 0.2, t)),
};

function add(i, l, r) {
  if (i >= 0 && i < N) { L[i] += l; R[i] += r; }
}

/* Pad: detuned soft-saw voices (few harmonics), crossfaded between chords. */
const padPhase = new Map();
for (let i = 0; i < N; i++) {
  const t = i / SR;
  const idx = t >= END ? 99 : Math.floor(t / CHORD_LEN);
  const into = t >= END ? t - END : t - idx * CHORD_LEN;
  const xf = smooth(0, 0.9, into); // fade new chord in
  const prev = t >= END ? prog[Math.floor(END / CHORD_LEN) % prog.length] : prog[(idx - 1 + prog.length) % prog.length];
  const cur = chordAt(t);
  let sl = 0, sr = 0;
  for (const [notes, g] of [[cur, xf], [idx === 0 ? cur : prev, 1 - xf]]) {
    if (g <= 0.001) continue;
    notes.slice(1).forEach((m, k) => {
      for (const det of [-0.08, 0.08]) {
        const key = `${m}:${det}`;
        const f = hz(m + det);
        const ph = (padPhase.get(key) ?? (rnd() + 1) * 3.14) + (2 * Math.PI * f) / SR;
        padPhase.set(key, ph);
        // 1st + 2nd + 3rd harmonics only → warm, filtered-saw feel
        const v = (Math.sin(ph) + 0.35 * Math.sin(2 * ph) + 0.12 * Math.sin(3 * ph)) * g * 0.028;
        const pan = 0.5 + (k % 2 ? 0.18 : -0.18) * (det > 0 ? 1 : -1);
        sl += v * (1 - pan); sr += v * pan;
      }
    });
  }
  // slow "breathing" swell
  const lfo = 0.85 + 0.15 * Math.sin(2 * Math.PI * 0.11 * t);
  const lv = level.pad(t) * lfo;
  add(i, sl * lv, sr * lv);
}

/* Bass: round sine + a touch of 2nd harmonic, on beats 1 and 3 with a long tail. */
for (let b = 0; b * BEAT < DUR; b++) {
  if (b % 4 !== 0 && b % 4 !== 2) continue;
  const t0 = b * BEAT;
  const lv = level.bass(t0) * (t0 >= END ? 0.8 : 1);
  if (lv < 0.01) continue;
  const f = hz(chordAt(t0 + 0.01)[0]);
  const len = Math.floor(SR * BEAT * 2);
  for (let j = 0; j < len; j++) {
    const tt = j / SR;
    const env = Math.min(1, tt / 0.02) * Math.exp(-tt * 1.6);
    const v = (Math.sin(2 * Math.PI * f * tt) + 0.25 * Math.sin(4 * Math.PI * f * tt)) * env * 0.16 * lv;
    add(Math.floor(t0 * SR) + j, v, v);
  }
}

/* Arpeggio: 8th-note plucks walking the chord, ping-pong panned, with a dotted-8th echo. */
const ARP_ORDER = [2, 3, 4, 5, 4, 3, 2, 4];
const pluck = (start, f, amp, pan) => {
  const len = Math.floor(SR * 0.9);
  for (let j = 0; j < len; j++) {
    const tt = j / SR;
    const env = Math.min(1, tt / 0.004) * Math.exp(-tt * 6.5);
    const v = (Math.sin(2 * Math.PI * f * tt) + 0.18 * Math.sin(4 * Math.PI * f * tt) * Math.exp(-tt * 14)) * env * amp;
    add(start + j, v * (1 - pan), v * pan);
  }
};
for (let k = 0; k * (BEAT / 2) < DUR; k++) {
  const t0 = k * (BEAT / 2);
  const lv = level.arp(t0);
  if (lv < 0.01) continue;
  const chord = chordAt(t0 + 0.01);
  const m = chord[ARP_ORDER[k % ARP_ORDER.length]] + 12;
  const f = hz(m);
  const amp = 0.05 * lv * (k % 2 ? 0.8 : 1);
  const pan = k % 2 ? 0.68 : 0.32;
  const s0 = Math.floor(t0 * SR);
  pluck(s0, f, amp, pan);
  pluck(s0 + Math.floor(SR * BEAT * 0.75), f, amp * 0.35, 1 - pan); // echo
  pluck(s0 + Math.floor(SR * BEAT * 1.5), f, amp * 0.12, pan);
}

/* Soft kick on every beat, shaker on the off-beats (only in the middle sections). */
for (let b = 0; b * BEAT < DUR; b++) {
  const t0 = b * BEAT;
  const lv = level.drums(t0);
  if (lv < 0.01) continue;
  const s0 = Math.floor(t0 * SR);
  // kick: sine with a pitch drop, gentle
  let ph = 0;
  for (let j = 0; j < SR * 0.35; j++) {
    const tt = j / SR;
    const f = 48 + 70 * Math.exp(-tt * 28);
    ph += (2 * Math.PI * f) / SR;
    const v = Math.sin(ph) * Math.exp(-tt * 9) * 0.3 * lv;
    add(s0 + j, v, v);
  }
  // shaker: high-passed noise burst on the "and"
  const s1 = s0 + Math.floor((SR * BEAT) / 2);
  let prev = 0;
  for (let j = 0; j < SR * 0.08; j++) {
    const tt = j / SR;
    const n = rnd();
    const hp = n - prev; prev = n; // crude high-pass
    const v = hp * Math.exp(-tt * 55) * 0.035 * lv;
    add(s1 + j, v * 0.8, v * 1.2);
  }
}

/* Simple stereo room reverb (a few feedback combs), low in the mix. */
const wetL = new Float32Array(N), wetR = new Float32Array(N);
for (const [d, g] of [[1557, 0.62], [1617, 0.6], [1491, 0.63], [1422, 0.64]]) {
  for (let i = d; i < N; i++) {
    wetL[i] += (L[i - d] + wetL[i - d] * g) * 0.12;
    wetR[i] += (R[i - d - 23 > 0 ? i - d - 23 : 0] + wetR[i - d] * g) * 0.12;
  }
}

/* Master: reverb blend, fades, soft clip, normalise to -1 dBFS. */
let peak = 0;
for (let i = 0; i < N; i++) {
  const m = level.master(i / SR);
  L[i] = Math.tanh((L[i] + wetL[i] * 0.35) * m * 1.1);
  R[i] = Math.tanh((R[i] + wetR[i] * 0.35) * m * 1.1);
  peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i]));
}
const gain = 0.89 / peak;

const buf = Buffer.alloc(44 + N * 4);
buf.write("RIFF", 0); buf.writeUInt32LE(36 + N * 4, 4); buf.write("WAVE", 8);
buf.write("fmt ", 12); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22);
buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34);
buf.write("data", 36); buf.writeUInt32LE(N * 4, 40);
for (let i = 0; i < N; i++) {
  buf.writeInt16LE(Math.round(L[i] * gain * 32767), 44 + i * 4);
  buf.writeInt16LE(Math.round(R[i] * gain * 32767), 46 + i * 4);
}
const out = join(here, "..", "public", "music.wav");
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, buf);
console.log(`wrote ${out} (${(buf.length / 1e6).toFixed(1)} MB, peak gain ${gain.toFixed(2)})`);
