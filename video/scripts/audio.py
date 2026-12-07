"""
Voice-over processing and final mix for the intro video. Needs Python 3 with numpy and scipy.

  python scripts/audio.py voice   raw recordings  -> public/voice/line1..6.wav + src/timeline.json
  node scripts/make-music.mjs     music.wav, arranged to the timeline
  python scripts/audio.py mix     voice + ducked music -> public/soundtrack.wav (-14 LUFS)

(`npm run audio` runs all three.)

Source: if assets-input/voice/enhanced_1.mp3 exists (one take of all six lines, already cleaned by a speech
enhancer), it is used: split at the silences between lines (word timings from video/voice/enhanced_full.json),
presence restored with a matched EQ (the enhancer leaves the voice ~20 dB dark above 2.5 kHz), de-essed,
compressed, breaths between lines dropped, each line matched to -18 LUFS. Otherwise the per-line recordings
(Line 1..6) go through the full chain below.

Voice chain per line: decode -> DC/high-pass 80 Hz -> spectral noise reduction (profile taken from the
silence before the first word) -> EQ (mud cut, presence, air) -> de-esser -> compressor -> loudness match
(-18 LUFS) -> peak limiter. Lines are trimmed to the speech (word timings from video/voice/lineN.json,
transcribed once with Whisper) and placed on a timeline that the scenes and captions follow.
"""
import json
import subprocess
import sys
from pathlib import Path

import numpy as np
from scipy import signal
from scipy.io import wavfile
from scipy.ndimage import maximum_filter1d, minimum_filter1d, uniform_filter, uniform_filter1d

ROOT = Path(__file__).resolve().parent.parent  # video/
RAW = ROOT.parent / "assets-input" / "voice"
FFMPEG = ROOT / "node_modules" / "@remotion" / "compositor-win32-x64-msvc" / "ffmpeg.exe"
SR = 48000
FPS = 30

# Caption chunks per line: (text shown, number of transcript words it covers).
# The text follows what was actually said; spelling follows the site (enquiry, follow-up).
CHUNKS = [
    [("Slow replies lose customers,", 4), ("and repetitive work eats your team's day.", 7), ("I'm Inaam, and I build AI that fixes both.", 9)],
    [("AI chatbots answer your customers", 5), ("from your own documents, day and night,", 7), ("and show where every answer came from.", 7)],
    [("AI agents go further:", 4), ("they read an enquiry, qualify the lead,", 7), ("update your CRM and draft the follow-up.", 7)],
    [("Need something bigger?", 3), ("I build custom AI software around the way you work,", 10), ("and fast, modern websites that turn visitors into enquiries.", 9)],
    [("Every project starts from your business problem,", 7), ("fits your tools, and is tested before launch.", 8)],
    [("Tell me where your business loses time or customers.", 9), ("Let's discuss your project.", 4)],
]
ENHANCED = RAW / "enhanced_1.mp3"
ENHANCED_WORDS = ROOT / "voice" / "enhanced_full.json"
# Matched EQ for the enhanced take: a little body back at 120-250 Hz, and about 75% of the measured gap to the raw recording's tonal balance
# (more would expose enhancer/MP3 artefacts). (Hz, dB), linear-phase.
PRESENCE = [(0, 0), (60, 0), (120, 4), (250, 3), (500, 0), (1000, 0), (1600, 2), (2200, 6), (2800, 12), (3500, 15), (6000, 15), (8000, 13),
            (11000, 13), (14000, 10), (18000, 5), (24000, 0)]
LEAD = 0.55       # scene appears this long before the voice starts
GAP = 0.45        # pause after a line before the next scene
FIRST_LEAD = 0.8  # a moment of music before the first word
OUTRO = 3.2       # hold on the last scene after the final word


# ───────────── helpers ─────────────

def db(x):
    return 20 * np.log10(np.maximum(x, 1e-9))


def undb(d):
    return 10 ** (d / 20)


def read_wav(p):
    sr, x = wavfile.read(p)
    x = x.astype(np.float64) / (32768 if x.dtype == np.int16 else 1)
    return sr, x


def write_wav(p, x):
    p.parent.mkdir(parents=True, exist_ok=True)
    wavfile.write(p, SR, (np.clip(x, -1, 1) * 32767).round().astype(np.int16))


def decode(src):
    """Any format ffmpeg reads -> mono float at 48 kHz (uses Remotion's bundled ffmpeg)."""
    tmp = ROOT / "out" / f"_decode_{src.stem.replace(' ', '')}.wav"  # the bundled ffmpeg has no raw-PCM pipe muxers
    tmp.parent.mkdir(exist_ok=True)
    subprocess.run([str(FFMPEG), "-v", "error", "-y", "-i", str(src), "-vn", "-ac", "1", "-ar", str(SR), "-c:a", "pcm_s16le", str(tmp)], check=True)
    _, x = read_wav(tmp)
    tmp.unlink()
    return x


def peaking(f0, gain_db, q):
    a = undb(gain_db / 2)
    w = 2 * np.pi * f0 / SR
    al = np.sin(w) / (2 * q)
    b = [1 + al * a, -2 * np.cos(w), 1 - al * a]
    aa = [1 + al / a, -2 * np.cos(w), 1 - al / a]
    return np.array(b) / aa[0], np.array(aa) / aa[0]


def shelf(f0, gain_db, high=True, s=0.8):
    a = undb(gain_db / 2)
    w = 2 * np.pi * f0 / SR
    al = np.sin(w) / 2 * np.sqrt((a + 1 / a) * (1 / s - 1) + 2)
    c = np.cos(w)
    sg = 1 if high else -1
    b0 = a * ((a + 1) + sg * (a - 1) * c + 2 * np.sqrt(a) * al)
    b1 = -2 * sg * a * ((a - 1) + sg * (a + 1) * c)
    b2 = a * ((a + 1) + sg * (a - 1) * c - 2 * np.sqrt(a) * al)
    a0 = (a + 1) - sg * (a - 1) * c + 2 * np.sqrt(a) * al
    a1 = 2 * sg * ((a - 1) - sg * (a + 1) * c)
    a2 = (a + 1) - sg * (a - 1) * c - 2 * np.sqrt(a) * al
    return np.array([b0, b1, b2]) / a0, np.array([a0, a1, a2]) / a0


def smooth_gain(g, attack, release):
    """One-pole smoothing with separate attack (gain going down) and release (going up)."""
    aa, ar = np.exp(-1 / (attack * SR)), np.exp(-1 / (release * SR))
    out = np.empty_like(g)
    y = g[0]
    for i, v in enumerate(g):
        k = aa if v < y else ar
        y = k * y + (1 - k) * v
        out[i] = y
    return out


def env_db(x, win):
    return db(np.sqrt(np.maximum(uniform_filter1d(x * x, max(1, int(win * SR))), 0) + 1e-18))


def lufs(x):
    """Integrated loudness, ITU-R BS.1770-4 (K-weighting at 48 kHz, gated). x: (n,) or (n, ch)."""
    x = x.reshape(len(x), -1)
    y = signal.lfilter([1.53512485958697, -2.69169618940638, 1.19839281085285], [1, -1.69065929318241, 0.73248077421585], x, axis=0)
    y = signal.lfilter([1.0, -2.0, 1.0], [1, -1.99004745483398, 0.99007225036621], y, axis=0)
    blk, hop = int(0.4 * SR), int(0.1 * SR)
    ms = np.array([(y[i:i + blk] ** 2).mean(0).sum() for i in range(0, len(y) - blk + 1, hop)])
    l = -0.691 + 10 * np.log10(ms + 1e-18)
    ms = ms[l > -70]
    rel = -0.691 + 10 * np.log10(ms.mean()) - 10
    ms = ms[-0.691 + 10 * np.log10(ms) > rel]
    return -0.691 + 10 * np.log10(ms.mean())


def limit(x, ceiling_db=-1.5, look=0.004, release=0.08):
    """Look-ahead peak limiter. Works on mono or stereo (linked)."""
    peak = np.abs(x).max(axis=1) if x.ndim == 2 else np.abs(x)
    target = np.minimum(1.0, undb(ceiling_db) / np.maximum(peak, 1e-9))
    n = int(look * SR)
    g = minimum_filter1d(target, 2 * n + 1)
    g = smooth_gain(g, 1e-5, release)
    g = np.minimum(g, minimum_filter1d(target, 2 * n + 1))
    g = uniform_filter1d(g, n)
    g = np.minimum(g, target)  # guarantee
    return x * (g[:, None] if x.ndim == 2 else g)


# ───────────── voice ─────────────

def denoise(x, start):
    """Spectral gating with a noise profile from the silence before the first word."""
    nper, hop = 2048, 512
    f, t, X = signal.stft(x, SR, nperseg=nper, noverlap=nper - hop)
    mag = np.abs(X)
    quiet = (t > 0.08) & (t < max(0.3, start - 0.25))
    nd = db(mag[:, quiet])
    thresh = nd.mean(1) + 2.0 * nd.std(1) + 3  # per-frequency gate
    mask = 1 / (1 + np.exp(-(db(mag) - thresh[:, None]) / 2.5))
    mask = uniform_filter(mask, size=(5, 5))   # smooth across frequency and time (no "musical noise")
    floor = undb(-16)
    g = floor + (1 - floor) * mask
    _, y = signal.istft(X * g, SR, nperseg=nper, noverlap=nper - hop)
    return y[: len(x)], db(np.median(mag[:, quiet])), quiet.sum()


def deess(x, freq=5500, max_cut=7):
    sos = signal.butter(4, freq, "hp", fs=SR, output="sos")
    hi = signal.sosfiltfilt(sos, x)
    lo = x - hi                                      # zero-phase split, sums back exactly
    e_hi, e_all = env_db(hi, 0.004), env_db(x, 0.004)
    speech = e_all > e_all.max() - 35
    thr = np.percentile(e_hi[speech], 88)
    over = np.maximum(0, e_hi - thr) + np.maximum(0, (e_hi - e_all) + 4) * 0.8  # loud OR sibilance-dominated
    cut = np.minimum(max_cut, over * 0.7)
    g = smooth_gain(undb(-cut), 0.001, 0.05)
    return lo + hi * g


def compress(x, ratio=3.0, knee=6, attack=0.006, release=0.12):
    e = env_db(x, 0.01)
    speech = e > e.max() - 30
    thr = np.percentile(e[speech], 55)
    over = e - thr
    red = np.where(over <= -knee / 2, 0,
                   np.where(over >= knee / 2, over * (1 - 1 / ratio), (1 - 1 / ratio) * (over + knee / 2) ** 2 / (2 * knee)))
    g = smooth_gain(undb(-red), attack, release)
    return x * g


def speech_bounds(x, words):
    """Trim points: just before the first word, just after the speech ends (ignoring later clicks)."""
    e = env_db(x, 0.02)
    floor = np.percentile(e, 8)
    active = e > floor + 14
    fr = int(0.01 * SR)
    act = active[::fr]
    w0 = words[0]["start"]
    on = np.where(act)[0]
    onset = on[on * 0.01 > w0 - 0.4][0] * 0.01 if len(on) else w0
    # end: walk forward from the second-to-last word's end until 0.35 s of silence
    k = int(words[-2]["end"] / 0.01) if len(words) > 1 else int(words[-1]["start"] / 0.01)
    quiet = 0
    while k < len(act) and quiet < 35:
        quiet = 0 if act[k] else quiet + 1
        k += 1
    end = (k - quiet) * 0.01
    end = min(end, words[-1]["end"] + 0.6, len(x) / SR)
    return max(0.0, min(onset, w0) - 0.1), end + 0.22


def process_line(i):
    src = next(p for p in RAW.iterdir() if p.stem.lower().replace(" ", "") == f"line{i}")
    x = decode(src)
    words = json.loads((ROOT / "voice" / f"line{i}.json").read_text())["words"]
    x = x - x.mean()
    x = signal.sosfilt(signal.butter(4, 80, "hp", fs=SR, output="sos"), x)
    x, noise_db, nframes = denoise(x, words[0]["start"])
    for b, a in (peaking(260, -3.5, 0.9), peaking(3200, 2.5, 0.9), shelf(9500, 2.0, high=True), shelf(140, -2.0, high=False)):
        x = signal.lfilter(b, a, x)
    x = deess(x)
    x = compress(x)
    t0, t1 = speech_bounds(x, words)
    return finish_line(i, x, words, t0, t1, f"{src.name}  noise profile {nframes} frames")


def presence_eq(x):
    f, g = zip(*PRESENCE)
    h = signal.firwin2(2047, np.array(f) / (SR / 2), undb(np.array(g, dtype=float)))
    return signal.fftconvolve(x, h, mode="same")


def enhanced_lines():
    """Split the single enhanced take into six processed lines."""
    x = decode(ENHANCED)
    words = json.loads(ENHANCED_WORDS.read_text())["words"]
    counts = [sum(n for _, n in c) for c in CHUNKS]
    assert sum(counts) == len(words), f"transcript has {len(words)} words, CHUNKS cover {sum(counts)}"
    x = x - x.mean()
    x = signal.sosfilt(signal.butter(4, 80, "hp", fs=SR, output="sos"), x)
    x = presence_eq(x)
    x = deess(x)
    x = compress(x)
    groups, k = [], 0
    for n in counts:
        groups.append(words[k:k + n])
        k += n
    fr = int(0.01 * SR)
    e = env_db(x, 0.01)[::fr]                   # 10 ms frames
    silent = e < -75                            # the enhancer leaves (near) digital silence between lines
    strong = e > e.max() - 32
    # cut in the middle of the longest silence between one line's last word and the next line's first
    cuts = [0]
    for a, b in zip(groups, groups[1:]):
        lo, hi = int((a[-1]["end"] - 0.35) / 0.01), int((b[0]["start"] + 0.35) / 0.01)
        best, run_start, best_span = None, None, 0
        for j in range(lo, hi + 1):
            if silent[j] and run_start is None:
                run_start = j
            if (not silent[j] or j == hi) and run_start is not None:
                if j - run_start > best_span:
                    best, best_span = (run_start + j) // 2, j - run_start
                run_start = None
        assert best is not None, f"no silence found between lines near {a[-1]['end']:.2f}s"
        cuts.append(best)
    cuts.append(len(e))
    out = []
    for i, (c0, c1) in enumerate(zip(cuts, cuts[1:])):
        # start just before clear speech, at the last silence before it (a breath separated by silence is dropped)
        on = c0 + int(np.argmax(e[c0:c1] > e[c0:c1].max() - 15))
        s0 = on
        while s0 > max(c0, on - 30) and not silent[s0 - 1]:
            s0 -= 1
        s0 = max(c0, s0 - 3)
        act = np.where(e[c0:c1] > -60)[0]
        last = c0 + act[-1]
        # ignore an isolated breath after the last word: end at the last strong speech + its natural decay
        last_strong = c0 + np.where(strong[c0:c1])[0][-1]
        tail = last_strong
        while tail < last and not silent[tail + 1]:
            tail += 1
        s1 = min(c1, tail + 12)
        seg = x[c0 * fr: c1 * fr]
        w = [{**wd, "start": wd["start"] - c0 * 0.01, "end": wd["end"] - c0 * 0.01} for wd in groups[i]]
        out.append(finish_line(i + 1, seg, w, (s0 - c0) * 0.01, (s1 - c0) * 0.01, f"{ENHANCED.name} {c0 * 0.01:.2f}-{c1 * 0.01:.2f}s"))
    return out


def finish_line(i, x, words, t0, t1, note):
    seg = x[int(t0 * SR): int(t1 * SR)].copy()
    fi, fo = int(0.03 * SR), int(0.12 * SR)
    seg[:fi] *= np.linspace(0, 1, fi) ** 2
    seg[-fo:] *= np.linspace(1, 0, fo) ** 2
    seg *= undb(-18 - lufs(seg))
    seg = limit(seg, -3)
    write_wav(ROOT / "public" / "voice" / f"line{i}.wav", seg)
    print(f"line{i}: {note}  kept {t0:.2f}-{t1:.2f}s ({t1 - t0:.2f}s)  {lufs(seg):.1f} LUFS  peak {db(np.abs(seg).max()):.1f} dBFS")
    return {"file": f"voice/line{i}.wav", "trim": t0, "dur": len(seg) / SR, "words": words}


def snap(t):
    return round(t * FPS) / FPS


def build_voice():
    lines = enhanced_lines() if ENHANCED.exists() else [process_line(i) for i in range(1, 7)]
    scenes, voice, cues = [], [], []
    t = 0.0
    for i, ln in enumerate(lines):
        lead = FIRST_LEAD if i == 0 else LEAD
        start = snap(t)
        at = start + lead
        end_speech = at + ln["dur"]
        dur = snap(end_speech + (OUTRO if i == len(lines) - 1 else GAP) - start)
        scenes.append({"from": start, "dur": dur})
        voice.append({"file": ln["file"], "at": round(at, 4), "dur": round(ln["dur"], 4)})
        # caption cues from word timings
        w, k = ln["words"], 0
        for j, (text, n) in enumerate(CHUNKS[i]):
            ws = w[k: k + n]
            assert len(ws) == n, f"line {i + 1}: chunk '{text}' wants {n} words, transcript has {len(w)}"
            k += n
            s = at + ws[0]["start"] - ln["trim"] - 0.08
            e = at + min(ws[-1]["end"], w[k]["start"] if k < len(w) else ws[-1]["end"] + 0.4) - ln["trim"] + 0.1
            e = min(e, at + ln["dur"])
            cues.append({"line": i, "chunk": j, "start": round(max(s, start), 3), "end": round(e, 3), "text": text})
        assert k == len(w), f"line {i + 1}: chunks cover {k} of {len(w)} words"
        t = start + dur
    # captions back-to-back within a line (no flicker): extend each cue to the next one's start if close
    for a, b in zip(cues, cues[1:]):
        if b["start"] - a["end"] < 0.6:
            a["end"] = b["start"]
    total = snap(t)
    tl = {"fps": FPS, "total": total, "scenes": scenes, "voice": voice, "cues": cues}
    (ROOT / "src" / "timeline.json").write_text(json.dumps(tl, indent=1))
    write_captions(cues)
    print(f"timeline: {total:.2f}s, scenes at " + ", ".join(f"{s['from']:.2f}" for s in scenes))


def write_captions(cues):
    """The site's caption track (.vtt) and the LinkedIn upload file (.srt), from the same cues."""
    def ts(t, sep):
        h, r = divmod(t, 3600)
        m, s = divmod(r, 60)
        return f"{int(h):02d}:{int(m):02d}:{int(s):02d}{sep}{int(round((s % 1) * 1000)) % 1000:03d}"
    out = ROOT.parent / "public" / "video"
    vtt = ["WEBVTT", ""] + [f"{ts(c['start'], '.')} --> {ts(c['end'], '.')}\n{c['text']}\n" for c in cues]
    srt = [f"{k + 1}\n{ts(c['start'], ',')} --> {ts(c['end'], ',')}\n{c['text']}\n" for k, c in enumerate(cues)]
    (out / "intro.vtt").write_text("\n".join(vtt), encoding="utf-8", newline="\n")
    (out / "intro.srt").write_text("\n".join(srt), encoding="utf-8", newline="\n")


# ───────────── mix ─────────────

def mix():
    tl = json.loads((ROOT / "src" / "timeline.json").read_text())
    n = int(round(tl["total"] * SR))
    v = np.zeros(n)
    for ln in tl["voice"]:
        _, seg = read_wav(ROOT / "public" / ln["file"])
        a = int(round(ln["at"] * SR))
        v[a: a + len(seg)] += seg[: n - a]
    sr, m = read_wav(ROOT / "public" / "music.wav")
    assert sr == SR, "music.wav must be 48 kHz: run `node scripts/make-music.mjs`"
    m = m[:n] if len(m) >= n else np.pad(m, ((0, n - len(m)), (0, 0)))

    # Music bed: sits 7 LU under the voice; ducks a further 8 dB while you speak, recovers in pauses.
    m *= undb(lufs(v) - 7 - lufs(m))
    ve = env_db(v, 0.05)
    speaking = maximum_filter1d((ve > ve.max() - 32).astype(float), int(0.25 * SR))  # 250 ms hold
    duck = smooth_gain(undb(-8 * speaking), 0.12, 0.7)
    m *= duck[:, None]

    out = m + v[:, None]
    out *= undb(-14 - lufs(out))   # online-video loudness (YouTube/LinkedIn ≈ -14 LUFS)
    out = limit(out, -1.5)
    fo = int(0.5 * SR)
    out[-fo:] *= np.linspace(1, 0, fo)[:, None]
    write_wav(ROOT / "public" / "soundtrack.wav", out)
    sp = speaking > 0.5
    print(f"soundtrack: {tl['total']:.2f}s  {lufs(out):.1f} LUFS  peak {db(np.abs(out).max()):.1f} dBFS  "
          f"voice {lufs(v[sp]):.1f} vs music {lufs(m[sp]):.1f} LUFS while speaking, music {lufs(m[~sp]):.1f} LUFS in pauses (pre-gain)")


if __name__ == "__main__":
    {"voice": build_voice, "mix": mix}[sys.argv[1]]()
