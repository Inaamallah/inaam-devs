"use client";

import { useRef } from "react";
import { Bell, Bot, CalendarCheck, Check, Database, MessageCircle, Search } from "lucide-react";
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";

const steps = [
  { icon: Search, tool: "understand_intent", out: "booking · 3 people · Thu" },
  { icon: CalendarCheck, tool: "calendar.check", out: "Thu 18:30 available" },
  { icon: Database, tool: "crm.upsert_contact", out: "lead #4821 created" },
  { icon: Bell, tool: "notify.team", out: "sent to #front-desk" },
];

/**
 * An illustration (not a live system) of what an agent does with one message.
 * Loops while visible; reduced motion shows the finished run.
 */
export function HeroAgentRun() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const q = gsap.utils.selector(root);
        const tl = gsap.timeline({ repeat: -1, repeatDelay: 2.2, defaults: { ease: "expo.out" } });
        tl.set(q("[data-step], [data-reply], [data-done]"), { autoAlpha: 0, y: 10 })
          .set(q("[data-check]"), { scale: 0 })
          .set(q("[data-typing]"), { autoAlpha: 0 })
          .set(q("[data-incoming]"), { autoAlpha: 0, y: 14 })
          .set(q("[data-bar]"), { scaleX: 0 })
          .to(q("[data-incoming]"), { autoAlpha: 1, y: 0, duration: 0.7 }, 0.3)
          .to(q("[data-typing]"), { autoAlpha: 1, duration: 0.2 }, 1.0);

        q("[data-step]").forEach((el, i) => {
          const at = 1.4 + i * 0.75;
          tl.to(el, { autoAlpha: 1, y: 0, duration: 0.5 }, at)
            .to(el.querySelector("[data-bar]"), { scaleX: 1, duration: 0.55, ease: "power2.inOut" }, at)
            .to(el.querySelector("[data-check]"), { scale: 1, duration: 0.4, ease: "back.out(2.5)" }, at + 0.5);
        });

        tl.to(q("[data-typing]"), { autoAlpha: 0, duration: 0.2 }, 4.6)
          .to(q("[data-reply]"), { autoAlpha: 1, y: 0, duration: 0.7 }, 4.7)
          .to(q("[data-done]"), { autoAlpha: 1, y: 0, duration: 0.6 }, 5.3)
          .to({}, { duration: 2.5 });

        const st = ScrollTrigger.create({
          trigger: root.current,
          start: "top bottom",
          end: "bottom top",
          onToggle: (self) => (self.isActive ? tl.play() : tl.pause()),
        });
        const onVis = () => (document.hidden ? tl.pause() : st.isActive && tl.play());
        document.addEventListener("visibilitychange", onVis);
        return () => document.removeEventListener("visibilitychange", onVis);
      });
    },
    { scope: root },
  );

  return (
    <figure ref={root} className="relative mx-auto w-full max-w-[32rem]">
      <div aria-hidden className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-signal/20 via-white/5 to-transparent" />
      <div className="relative overflow-hidden rounded-[1.6rem] border border-white/10 bg-night text-fog shadow-[0_30px_80px_-30px_rgb(0_0_0/0.8)]">
        <div className="flex items-center justify-between border-b border-night-line px-5 py-3.5">
          <div className="flex items-center gap-2">
            <span className="size-2.5 rounded-full bg-white/15" />
            <span className="size-2.5 rounded-full bg-white/15" />
            <span className="size-2.5 rounded-full bg-white/15" />
          </div>
          <p className="font-mono text-[0.68rem] tracking-wide text-fog-2">agent run · restaurant-bookings</p>
        </div>

        <div className="space-y-4 p-5 sm:p-6">
          <div data-incoming className="flex items-start gap-3">
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#25D366]/15 text-[#5be39a]">
              <MessageCircle aria-hidden className="size-4" />
            </span>
            <div className="rounded-2xl rounded-tl-sm bg-white/[0.06] px-4 py-3 text-[0.92rem] leading-snug">
              <p className="mb-1 font-mono text-[0.65rem] text-fog-2">WhatsApp · 22:47</p>
              Hi! Do you have a table for 3 on Thursday evening?
            </div>
          </div>

          <ol className="space-y-2 pl-11" aria-label="Agent steps">
            {steps.map(({ icon: Icon, tool, out }) => (
              <li key={tool} data-step className="relative overflow-hidden rounded-xl border border-night-line bg-night-2 px-3.5 py-2.5">
                <span data-bar aria-hidden className="absolute inset-0 origin-left bg-signal/[0.06]" />
                <div className="relative flex items-center gap-3">
                  <Icon aria-hidden className="size-4 shrink-0 text-fog-2" />
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-[0.72rem] text-signal">{tool}()</p>
                    <p className="truncate text-[0.8rem] text-fog-2">{out}</p>
                  </div>
                  <span data-check className="grid size-5 place-items-center rounded-full bg-signal text-night">
                    <Check aria-hidden className="size-3" strokeWidth={3} />
                  </span>
                </div>
              </li>
            ))}
          </ol>

          <div data-typing className="flex items-center gap-1 pl-11" aria-hidden>
            <span className="typing-dot size-1.5 rounded-full bg-fog-2" />
            <span className="typing-dot size-1.5 rounded-full bg-fog-2" />
            <span className="typing-dot size-1.5 rounded-full bg-fog-2" />
          </div>

          <div data-reply className="flex items-start justify-end gap-3">
            <div className="rounded-2xl rounded-tr-sm bg-signal px-4 py-3 text-[0.92rem] leading-snug text-night">
              Yes! Thursday at 18:30 for 3 is free. Shall I book it under your name?
            </div>
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white/10">
              <Bot aria-hidden className="size-4" />
            </span>
          </div>

          <p data-done className="flex items-center justify-between border-t border-night-line pt-3 font-mono text-[0.68rem] text-fog-2">
            <span>4 tools · 0 staff time</span>
            <span className="text-signal">replied in 2.1s</span>
          </p>
        </div>
      </div>
      <figcaption className="mt-3 text-center font-mono text-[0.68rem] text-ink-2">
        Illustration of an agent run. Try the working demos below.
      </figcaption>
    </figure>
  );
}
