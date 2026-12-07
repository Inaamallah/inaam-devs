# Intro video: voiceover script

> **Status (2026-12-07): the enhanced take (`enhanced_1.mp3`) is in the video.** The final video runs 49.2 s. It's one continuous take of the script, word for word, so the captions follow the script exactly. Scene timings follow your recording.
>
> **Processing applied:**
> - split at the silences between lines; breaths before a line are dropped
> - matched EQ: the enhancer left the voice about 20 dB dark above 2.5 kHz, so presence and air are restored (about 75% of the gap, to avoid exposing artefacts), plus a little body at 120–250 Hz
> - de-esser and 3:1 compression (dynamic spread 17 → 9 dB)
> - every line matched to −18 LUFS
> - no noise reduction needed: the enhancer already left clean silence
>
> **The mix:** the music sits about 15 LU under your voice while you speak and rises in the pauses. Mastered to −14 LUFS.
>
> The pipeline is `video/scripts/audio.py`. To swap the take, replace `assets-input/voice/enhanced_1.mp3`, re-transcribe, then run `npm run audio` in `video/` and render.

Version 2. It opens with the client's problem and how you fix it, and covers all four services: chatbots, AI agents, AI software and websites. When the voice is added, the video's captions and scenes will be updated to match these words exactly. Natural speaking speed fits each window, so don't rush.

| # | Time | On screen | Say this | Delivery |
|---|---|---|---|---|
| 1 | 0:00 – 0:07 | The problem, then your name | **"Slow replies lose customers, and repetitive work eats your team's day. I'm Inaam, and I build AI that fixes both."** | Start calm and serious on the problem. Brighten on "I'm Inaam". Small pause before "fixes both". |
| 2 | 0:07 – 0:14 | Chatbot answering with a source | **"AI chatbots answer your customers from your own documents, day and night, and show where every answer came from."** | Clear and confident: this is the first fix. |
| 3 | 0:14 – 0:22 | Agent running its steps | **"AI agents go further: they read an enquiry, qualify the lead, update your CRM and draft the follow-up."** | Steady rhythm, as if listing steps. Stress "go further". |
| 4 | 0:22 – 0:30 | AI software and websites | **"Need something bigger? I build custom AI software around the way you work, and fast, modern websites that turn visitors into enquiries."** | Lift on "Need something bigger?", like a question to a friend. Then even and assured. |
| 5 | 0:30 – 0:36 | How you work | **"Every project starts from your business problem, fits your tools, and is tested before launch."** | Confident and reassuring. |
| 6 | 0:36 – 0:42 | Call to action | **"Tell me where your business loses time or customers. Let's discuss your project."** | Slow down slightly. Friendly, direct invitation. |

About 105 words in total.

## How to record

**Record each line as a separate file.** Then I can place every line exactly on its scene, and retake one line without redoing the rest.

1. **Room:** a small room with soft things (bed, curtains, clothes in a wardrobe) is better than an empty room. Turn off the fan and AC, and close the windows.
2. **Mic:** phone voice recorder, earphone mic or a USB mic all work. Hold it **15–20 cm** from your mouth, slightly to the side so your breath doesn't hit it.
3. **Before each line:** stay silent for 2 seconds (I use this silence to measure and remove the room noise). Then speak the line and stay silent for 1 more second.
4. **Takes:** record 2–3 takes of each line and keep the one you like.
5. **Level:** speak at normal volume. If the recording app shows a meter, peaks should sit around the middle, never in the red.
6. **Format:** WAV is best. M4A or MP3 from a phone is fine.

**Name the files** `line1.wav`, `line2.wav` … `line6.wav` (any of the formats above), and put them in:

```
d:\Projects\Portfolio\inaam-engineer\assets-input\voice\
```

One single recording of the whole script also works. I'll cut it into lines myself, but separate lines give a tighter result.

## What happens after you add the files

- **Clean-up:**
  - remove low rumble (traffic, AC hum)
  - reduce background hiss and noise using the silent part
  - soften harsh "s" sounds
  - gentle EQ for clarity and warmth
  - light compression so quiet and loud words sound even
- **Loudness:** set to the standard level for online video, so it's loud and clear on phones and laptops without clipping.
- **Timing:** each line is placed at the start of its scene. If a line is a little long, I nudge it rather than speed up your voice.
- **Music:** the background music automatically dips under your voice and comes back up in the gaps (ducking), so it never competes with you.
- **Video update:** captions, the `.vtt`/`.srt` files and the scene timings change to the new script. A new scene shows AI software and websites, and the opening scene shows the problem first.
- **Re-render:** both the website video and the square LinkedIn video.
