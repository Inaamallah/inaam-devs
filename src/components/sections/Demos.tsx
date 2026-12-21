"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { Bot, FileSearch, MessagesSquare, Mic } from "lucide-react";
import { KnowledgeDemo } from "@/components/demos/KnowledgeDemo";
import { LeadAgentDemo } from "@/components/demos/LeadAgentDemo";
import { SupportChatDemo } from "@/components/demos/SupportChatDemo";
import { VoiceDemo } from "@/components/demos/VoiceDemo";
import { buttonClass, SectionHeading } from "@/components/ui/primitives";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { prefillEnquiry } from "@/lib/prefill";

const demos = [
  {
    id: "support",
    icon: MessagesSquare,
    tab: "Support chatbot",
    title: "Customer support chatbot",
    shows: "Answers from the clinic's own information, takes booking requests and hands off to a human when it doesn't know.",
    forYou: "Your FAQs, prices and policies, on your website or WhatsApp.",
    service: "AI Chatbot",
    Component: SupportChatDemo,
  },
  {
    id: "knowledge",
    icon: FileSearch,
    tab: "Knowledge assistant",
    title: "Knowledge assistant (RAG)",
    shows: "Retrieves the right sections of a document, answers only from them and cites each one. Click a citation to check it.",
    forYou: "Your handbooks, SOPs, manuals and policies, answerable in seconds.",
    service: "Knowledge Base Assistant (RAG)",
    Component: KnowledgeDemo,
  },
  {
    id: "lead",
    icon: Bot,
    tab: "Lead agent + workflow",
    title: "Lead qualification agent",
    shows: "Reads an enquiry, extracts the facts, scores the lead with fixed rules, writes it to a CRM, drafts a reply for approval and routes it.",
    forYou: "Every enquiry answered and sorted in seconds, with hot leads sent straight to you.",
    service: "AI Agent / Workflow Automation",
    Component: LeadAgentDemo,
  },
  {
    id: "voice",
    icon: Mic,
    tab: "Voice agent",
    title: "Voice agent",
    shows: "Speak a question: it's transcribed, answered by the same grounded assistant and read back to you.",
    forYou: "A receptionist for your phone line that answers routine calls around the clock.",
    service: "Voice agent",
    Component: VoiceDemo,
  },
] as const;

export function Demos() {
  const [active, setActive] = useState<(typeof demos)[number]["id"]>("support");
  const root = useRef<HTMLElement>(null);
  const { contextSafe } = useGSAP({ scope: root });
  const demo = demos.find((d) => d.id === active)!;

  const select = contextSafe((id: typeof active) => {
    if (id === active) return;
    setActive(id);
    if (window.matchMedia(MOTION_OK).matches) {
      requestAnimationFrame(() => gsap.fromTo("[data-demo-panel]", { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.55, ease: "expo.out" }));
    }
  });

  const onTabKey = (e: React.KeyboardEvent, i: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = demos[(i + (e.key === "ArrowRight" ? 1 : demos.length - 1)) % demos.length];
    select(next.id);
    document.getElementById(`demo-tab-${next.id}`)?.focus();
  };

  return (
    <section ref={root} id="demos" aria-labelledby="demos-title" className="on-night grain relative overflow-hidden bg-night py-20 text-fog md:py-28">
      <div aria-hidden className="dot-grid-night pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_60%)]" />
      <div className="container-x relative">
        <div className="grid gap-6 md:grid-cols-[1.3fr_1fr] md:items-end">
          <SectionHeading
            night
            id="demos-title"
            eyebrow="Solutions · live demos"
            title="Don't read about it. Try it."
            sub="Four working demos, running on real AI models. Ask anything."
          />
          <p data-reveal className="rounded-2xl border border-night-line p-4 text-sm leading-relaxed text-fog-2">
            <span className="font-medium text-fog">Honest label:</span> these run on sample data for fictional businesses, not on a client&apos;s live system. If the
            free AI tier is busy, the demo switches to a scripted fallback and tells you.
          </p>
        </div>

        <div role="tablist" aria-label="Demos" className="scrollbar-none -mx-5 mt-10 flex gap-2 overflow-x-auto px-5 md:mx-0 md:px-0">
          {demos.map((d, i) => {
            const Icon = d.icon;
            const selected = d.id === active;
            return (
              <button
                key={d.id}
                id={`demo-tab-${d.id}`}
                role="tab"
                type="button"
                aria-selected={selected}
                aria-controls="demo-panel"
                tabIndex={selected ? 0 : -1}
                onKeyDown={(e) => onTabKey(e, i)}
                onClick={() => select(d.id)}
                className={`flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-4 text-sm transition-colors duration-300 ${
                  selected ? "border-signal bg-signal text-night" : "border-white/15 text-fog-2 hover:border-white/40 hover:text-fog"
                }`}
              >
                <Icon aria-hidden className="size-4" />
                {d.tab}
              </button>
            );
          })}
        </div>

        <div id="demo-panel" role="tabpanel" aria-labelledby={`demo-tab-${demo.id}`} data-demo-panel className="mt-6">
          <div className="mb-5 grid gap-3 md:grid-cols-[1fr_1fr_auto] md:items-center md:gap-6">
            <div>
              <h3 className="text-xl font-semibold">{demo.title}</h3>
              <p className="mt-1 text-[0.93rem] leading-relaxed text-fog-2">{demo.shows}</p>
            </div>
            <p className="text-[0.93rem] leading-relaxed text-fog-2">
              <span className="text-signal">For your business: </span>
              {demo.forYou}
            </p>
            <Link href="#contact" onClick={() => prefillEnquiry({ service: demo.service, note: `I tried the ${demo.tab} demo.` })} className={buttonClass("night", "text-sm")}>
              I want one of these
            </Link>
          </div>
          <demo.Component key={demo.id} />
        </div>
      </div>
    </section>
  );
}
