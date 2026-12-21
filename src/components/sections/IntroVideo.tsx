"use client";

import { useRef, useState } from "react";
import { Play } from "lucide-react";
import { video } from "@/content/copy";

export function IntroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);

  const start = () => {
    setStarted(true);
    requestAnimationFrame(() => ref.current?.play().catch(() => undefined));
  };

  return (
    <section aria-labelledby="video-title" className="pb-20 md:pb-28">
      <div className="container-x">
        <div data-reveal className="grid items-end gap-4 md:grid-cols-[1fr_auto]">
          <div>
            <p className="eyebrow mb-3 text-signal-deep">Intro · {video.duration}</p>
            <h2 id="video-title" className="display text-4xl md:text-5xl">
              {video.title}
            </h2>
          </div>
          <p className="max-w-sm text-ink-2">{video.sub}</p>
        </div>

        <div data-reveal className="relative mt-8 overflow-hidden rounded-[1.6rem] border border-white/10 bg-night shadow-[0_30px_80px_-40px_rgb(0_0_0/0.8)]">
          <video
            ref={ref}
            className="aspect-video w-full"
            poster={video.poster}
            controls={started}
            playsInline
            preload="none"
            aria-describedby="video-transcript"
          >
            <source src={video.src} type="video/mp4" />
            <track kind="captions" src={video.captions} srcLang="en" label="English (captions are also burned into the video)" />
          </video>
          {!started && (
            <button
              type="button"
              onClick={start}
              className="group absolute inset-0 grid place-items-center bg-gradient-to-t from-night/50 via-transparent to-transparent"
              aria-label={`Play the ${video.durationLabel} intro video`}
            >
              <span className="flex items-center gap-3 rounded-full bg-signal py-3 pr-6 pl-3 text-night shadow-xl transition-transform duration-300 group-hover:scale-105">
                <span className="grid size-10 place-items-center rounded-full bg-night text-signal">
                  <Play aria-hidden className="size-4 translate-x-px fill-current" />
                </span>
                <span className="font-medium">Watch the intro</span>
              </span>
            </button>
          )}
        </div>

        <div className="mt-4">
          <button
            type="button"
            className="text-sm text-ink-2 underline underline-offset-4 hover:text-ink"
            aria-expanded={showTranscript}
            aria-controls="video-transcript"
            onClick={() => setShowTranscript((s) => !s)}
          >
            {showTranscript ? "Hide transcript" : "Read the transcript"}
          </button>
          <div id="video-transcript" hidden={!showTranscript} className="mt-3 max-w-2xl space-y-2 text-ink-2">
            {video.transcript.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
