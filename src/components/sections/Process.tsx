"use client";

import { useRef } from "react";
import { SectionHeading } from "@/components/ui/primitives";
import { process } from "@/content/copy";
import { gsap, MOTION_OK, REDUCED, useGSAP } from "@/lib/gsap";

export function Process() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          "[data-progress]",
          { scaleY: 0 },
          { scaleY: 1, ease: "none", scrollTrigger: { trigger: "[data-steps]", start: "top 65%", end: "bottom 65%", scrub: 0.6 } },
        );
        gsap.utils.toArray<HTMLElement>("[data-step]").forEach((step) => {
          gsap.to(step, {
            "--lit": 1,
            duration: 0.4,
            scrollTrigger: { trigger: step, start: "top 65%", toggleActions: "play none none reverse" },
          });
        });
      });
      mm.add(REDUCED, () => {
        gsap.set("[data-progress]", { scaleY: 1 });
        gsap.set("[data-step]", { "--lit": 1 });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="process" aria-labelledby="process-title" className="border-t border-line py-20 md:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading id="process-title" eyebrow={process.eyebrow} title={process.title} sub={process.sub} />
        </div>

        <ol data-steps className="relative">
          <span aria-hidden className="absolute top-2 bottom-2 left-[1.15rem] w-px bg-line" />
          <span aria-hidden data-progress className="absolute top-2 bottom-2 left-[1.15rem] w-px origin-top bg-signal" />
          {process.steps.map((s, i) => (
            <li key={s.name} data-step style={{ ["--lit" as string]: 0 }} className="relative grid grid-cols-[2.3rem_1fr] gap-5 pb-10 last:pb-0">
              <span
                className="relative z-10 grid size-[2.3rem] place-items-center rounded-full border font-mono text-xs transition-colors"
                style={{
                  background: "color-mix(in srgb, var(--color-signal) calc(var(--lit) * 100%), var(--color-paper))",
                  color: "color-mix(in srgb, var(--color-night) calc(var(--lit) * 100%), var(--color-ink-2))",
                  borderColor: "color-mix(in srgb, var(--color-signal) calc(var(--lit) * 100%), rgb(255 255 255 / 0.18))",
                }}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="pt-1">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <h3 className="text-xl font-semibold tracking-tight">{s.name}</h3>
                  <span className="rounded-full bg-signal/15 px-2.5 py-0.5 font-mono text-[0.68rem] text-signal">{s.tag}</span>
                </div>
                <p className="mt-2 max-w-md leading-relaxed text-ink-2">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
