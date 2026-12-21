"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { Bot, Check, Clock, CodeXml, Globe, MessagesSquare, Plug, Sparkles } from "lucide-react";
import { buttonClass, SectionHeading } from "@/components/ui/primitives";
import { intents, SHOW_PRICES, services, type Offer, type Package } from "@/content/copy";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { prefillEnquiry } from "@/lib/prefill";

const serviceForOffer: Record<Offer["id"], string> = {
  chatbots: "AI Chatbot",
  agents: "AI Agent / Workflow Automation",
  software: "AI software development",
  websites: "Custom website design",
};

/** Each offer's detail page. */
const pageForOffer: Partial<Record<Offer["id"], { href: string; label: string }>> = {
  chatbots: { href: "/services/ai-chatbots", label: "Everything about AI chatbots" },
  agents: { href: "/services/ai-agents", label: "Everything about AI agents" },
  software: { href: "/services/ai-software", label: "Everything about AI software" },
  websites: { href: "/services/websites", label: "Everything about websites" },
};

const iconForOffer = { chatbots: MessagesSquare, agents: Bot, software: CodeXml, websites: Globe } satisfies Record<Offer["id"], unknown>;

export function Services() {
  const [active, setActive] = useState<Offer["id"]>("chatbots");
  const [highlight, setHighlight] = useState<string | null>(null);
  const root = useRef<HTMLElement>(null);
  const offer = services.offers.find((o) => o.id === active)!;

  const { contextSafe } = useGSAP({ scope: root });

  const animateIn = contextSafe(() => {
    if (!window.matchMedia(MOTION_OK).matches) return;
    gsap.fromTo("[data-pkg]", { y: 26, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.6, stagger: 0.07, ease: "expo.out" });
    gsap.fromTo("[data-offer-intro]", { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: "expo.out" });
  });

  const switchTo = (id: Offer["id"], pkg: string | null = null) => {
    setHighlight(pkg);
    if (id === active) {
      if (pkg) document.getElementById(`pkg-${pkg}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    setActive(id);
    requestAnimationFrame(() => {
      animateIn();
      if (pkg) document.getElementById(`pkg-${pkg}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  };

  return (
    <section ref={root} id="services" aria-labelledby="services-title" className="border-t border-line py-20 md:py-28">
      <div className="container-x">
        <SectionHeading id="services-title" eyebrow={services.eyebrow} title={services.title} sub={services.sub} />

        {/* Intent router: plain-language entry points into the right package */}
        <div data-reveal className="mt-10 rounded-2xl border border-line bg-paper-2/50 p-4 md:p-5">
          <p className="mb-3 flex items-center gap-2 text-sm font-medium">
            <Sparkles aria-hidden className="size-4 text-signal-deep" /> Not sure where to start? Pick what sounds like you:
          </p>
          <div className="flex flex-wrap gap-2">
            {intents.map((it) => (
              <button
                key={it.label}
                type="button"
                onClick={() => switchTo(it.offer, it.pkg)}
                className={`rounded-full border px-3.5 py-2 text-left text-sm transition-colors ${
                  highlight === it.pkg ? "border-ink bg-ink text-paper" : "border-ink/15 bg-paper hover:border-ink/50"
                }`}
              >
                {it.label}
              </button>
            ))}
          </div>
        </div>

        <div data-reveal className="mt-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div role="tablist" aria-label="Service type" className="grid grid-cols-2 gap-1 rounded-[1.4rem] border border-ink/15 bg-paper-2/60 p-1 sm:inline-flex sm:rounded-full">
            {services.offers.map((o) => {
              const Icon = iconForOffer[o.id];
              const selected = o.id === active;
              return (
                <button
                  key={o.id}
                  role="tab"
                  id={`tab-${o.id}`}
                  aria-selected={selected}
                  aria-controls={`panel-${o.id}`}
                  type="button"
                  onClick={() => switchTo(o.id)}
                  className={`flex min-h-11 items-center justify-center gap-2 rounded-full px-4 text-sm font-medium whitespace-nowrap transition-colors duration-300 sm:px-5 ${
                    selected ? "bg-ink text-paper" : "text-ink-2 hover:text-ink"
                  }`}
                >
                  <Icon aria-hidden className="size-4" />
                  {o.label}
                </button>
              );
            })}
          </div>
        </div>

        <div id={`panel-${offer.id}`} role="tabpanel" aria-labelledby={`tab-${offer.id}`} className="mt-8">
          <div data-offer-intro className="grid gap-8 rounded-[1.6rem] border border-line bg-paper-2/40 p-6 md:grid-cols-[1.2fr_1fr] md:p-8">
            <div>
              <h3 className="display text-3xl md:text-4xl">{offer.title}</h3>
              <p className="mt-4 leading-relaxed text-ink-2">{offer.what}</p>
              {pageForOffer[offer.id] && (
                <Link href={pageForOffer[offer.id]!.href} className="mt-5 inline-flex items-center gap-1.5 font-medium underline-offset-4 hover:underline">
                  {pageForOffer[offer.id]!.label}
                  <span aria-hidden>→</span>
                </Link>
              )}
            </div>
            <div>
              <p className="eyebrow mb-3 text-ink-2">What it can do</p>
              <ul className="grid gap-2.5">
                {offer.canDo.map((c) => (
                  <li key={c} className="flex gap-2.5">
                    <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-signal-deep" strokeWidth={2.5} />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className={`mt-6 grid gap-5 ${offer.packages.length === 2 ? "md:grid-cols-2" : "lg:grid-cols-3"}`}>
            {offer.packages.map((p) => (
              <PackageCard key={p.id} pkg={p} offer={offer} highlighted={highlight === p.id} />
            ))}
          </div>
        </div>

        <div data-reveal className="mt-8 grid gap-5 lg:grid-cols-[1.6fr_1fr]">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 rounded-2xl border border-line p-5 text-sm text-ink-2">
            {services.terms.map((t) => (
              <li key={t} className="flex items-center gap-2">
                <Check aria-hidden className="size-4 text-signal-deep" strokeWidth={2.5} />
                {t}
              </li>
            ))}
          </ul>
          <div className="rounded-2xl border border-line p-5">
            <p className="flex items-baseline justify-between gap-3">
              <span className="font-medium">{services.care.title}</span>
              <span className="font-mono text-sm">{SHOW_PRICES ? services.care.price : "Monthly"}</span>
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-ink-2">{services.care.text}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function PackageCard({ pkg, offer, highlighted = false }: { pkg: Package; offer: Offer; highlighted?: boolean }) {
  const card = useRef<HTMLElement>(null);

  const onMove = (e: React.PointerEvent) => {
    const el = card.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  const dark = pkg.popular;

  return (
    <article
      ref={card}
      id={`pkg-${pkg.id}`}
      data-pkg
      onPointerMove={onMove}
      className={`group relative flex flex-col overflow-hidden rounded-[1.4rem] border p-6 transition-[transform,box-shadow,border-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 md:p-7 ${
        dark ? "on-night border-night bg-night text-fog shadow-[0_24px_60px_-30px_rgb(18_18_20/0.7)]" : "border-line bg-paper hover:shadow-[0_24px_60px_-34px_rgb(18_18_20/0.35)]"
      } ${highlighted ? "ring-2 ring-signal-deep ring-offset-4 ring-offset-paper" : ""}`}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: `radial-gradient(420px circle at var(--mx,50%) var(--my,0%), ${dark ? "rgb(200 240 60 / 0.10)" : "rgb(200 240 60 / 0.22)"}, transparent 60%)`,
        }}
      />
      <div className="relative flex items-start justify-between gap-3">
        <h4 className="text-xl font-semibold tracking-tight">{pkg.name}</h4>
        {pkg.popular && <span className="rounded-full bg-signal px-2.5 py-1 font-mono text-[0.65rem] tracking-wide text-night uppercase">Recommended start</span>}
      </div>
      <p className={`relative mt-2 text-sm leading-relaxed ${dark ? "text-fog-2" : "text-ink-2"}`}>{pkg.idealFor}</p>

      <div className="relative mt-6 flex flex-wrap items-baseline gap-x-2 gap-y-1">
        <span className="display text-4xl whitespace-nowrap">{SHOW_PRICES ? pkg.price : "Custom quote"}</span>
        {SHOW_PRICES && <span className={`text-sm ${dark ? "text-fog-2" : "text-ink-2"}`}>{pkg.priceNote}</span>}
      </div>
      <p className={`relative mt-2 flex items-center gap-1.5 font-mono text-xs ${dark ? "text-fog-2" : "text-ink-2"}`}>
        <Clock aria-hidden className="size-3.5" /> {pkg.timeline}
      </p>

      <div className={`relative my-6 h-px ${dark ? "bg-night-line" : "bg-line"}`} />

      <p className={`relative text-sm ${dark ? "text-fog-2" : "text-ink-2"}`}>
        <span className={`font-medium ${dark ? "text-fog" : "text-ink"}`}>Solves: </span>
        {pkg.solves}
      </p>
      <ul className="relative mt-4 grid gap-2.5 text-[0.95rem]">
        {pkg.features.map((f) => (
          <li key={f} className="flex gap-2.5">
            <Check aria-hidden className={`mt-0.5 size-4 shrink-0 ${dark ? "text-signal" : "text-signal-deep"}`} strokeWidth={2.5} />
            {f}
          </li>
        ))}
      </ul>

      <details className={`group/d relative mt-5 rounded-xl border px-4 py-3 text-sm ${dark ? "border-night-line" : "border-line"}`}>
        <summary className="flex items-center justify-between font-medium">
          Deliverables &amp; integrations
          <span aria-hidden className="font-mono text-xs transition-transform group-open/d:rotate-45">+</span>
        </summary>
        <ul className={`mt-3 list-disc space-y-1 pl-4 ${dark ? "text-fog-2" : "text-ink-2"}`}>
          {pkg.deliverables.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
        <p className={`mt-3 flex gap-2 ${dark ? "text-fog-2" : "text-ink-2"}`}>
          <Plug aria-hidden className="mt-0.5 size-4 shrink-0" />
          {pkg.integrations}
        </p>
      </details>

      <div className="relative mt-auto pt-7">
        <Link
          href="#contact"
          onClick={() => prefillEnquiry({ service: serviceForOffer[offer.id], note: `Interested in: ${pkg.name}` })}
          className={buttonClass(dark ? "signal" : "primary", "w-full")}
        >
          {pkg.cta}
        </Link>
      </div>
    </article>
  );
}
