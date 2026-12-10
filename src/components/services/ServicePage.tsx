import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { KnowledgeDemo } from "@/components/demos/KnowledgeDemo";
import { LeadAgentDemo } from "@/components/demos/LeadAgentDemo";
import { SupportChatDemo } from "@/components/demos/SupportChatDemo";
import { VoiceDemo } from "@/components/demos/VoiceDemo";
import { PageReady } from "@/components/motion/PageReady";
import { Contact } from "@/components/sections/Contact";
import { CtaBand } from "@/components/sections/CtaBand";
import { Faq } from "@/components/sections/Faq";
import { Process } from "@/components/sections/Process";
import { PackageCard } from "@/components/sections/Services";
import { ButtonLink, SectionHeading } from "@/components/ui/primitives";
import { SHOW_PRICES, services } from "@/content/copy";
import type { PageSection, ServicePageConfig } from "@/content/services/types";
import { site } from "@/content/site";
import { ids, jsonLdHtml } from "@/content/structured-data";

const demoComponents = { support: SupportChatDemo, voice: VoiceDemo, lead: LeadAgentDemo, knowledge: KnowledgeDemo };

export function servicePageMetadata(c: ServicePageConfig): Metadata {
  const title = `${c.seo.title} | ${site.brand}`;
  return {
    title: c.seo.title,
    description: c.seo.description,
    alternates: { canonical: c.path },
    openGraph: { type: "website", url: c.path, title, description: c.seo.description },
    twitter: { card: "summary_large_image", title, description: c.seo.description },
  };
}

function schema(c: ServicePageConfig) {
  const url = `${site.url}${c.path}`;
  const offer = services.offers.find((o) => o.id === c.offer)!;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: c.schema.name,
        serviceType: c.schema.serviceType,
        description: c.hero.answer,
        url,
        provider: { "@id": ids.business },
        areaServed: "Worldwide",
        audience: { "@type": "BusinessAudience", name: c.schema.audience },
        offers: offer.packages.map((pkg) => {
          const price = SHOW_PRICES ? pkg.price.replace(/,/g, "").match(/\$(\d+)/)?.[1] : undefined;
          return {
            "@type": "Offer",
            name: pkg.name,
            ...(price ? { price, priceCurrency: "USD" } : {}),
            description: `${pkg.price}, ${pkg.priceNote}. ${pkg.timeline}. ${pkg.solves}`,
            url: `${url}#pkg-${pkg.id}`,
          };
        }),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
          { "@type": "ListItem", position: 2, name: c.breadcrumb.parent.name, item: `${site.url}${c.breadcrumb.parent.href}` },
          { "@type": "ListItem", position: 3, name: c.breadcrumb.name, item: url },
        ],
      },
    ],
  };
}

function Section({ s, c }: { s: PageSection; c: ServicePageConfig }) {
  switch (s.type) {
    case "cards":
      return (
        <section aria-labelledby={`${s.id}-title`} className="border-t border-line py-20 md:py-24">
          <div className="container-x">
            <SectionHeading id={`${s.id}-title`} eyebrow={s.eyebrow} title={s.title} sub={s.sub} />
            <div className={`mt-10 grid gap-5 ${s.cols === 3 ? "md:grid-cols-2 lg:grid-cols-3" : "md:grid-cols-2"}`}>
              {s.items.map((it) => (
                <article key={it.name} data-reveal className="flex flex-col rounded-[1.4rem] border border-line bg-paper-2/40 p-6 md:p-7">
                  <h3 className="text-xl font-semibold tracking-tight">{it.name}</h3>
                  <p className="mt-3 leading-relaxed text-ink-2">{it.text}</p>
                  {it.link && (
                    <Link href={it.link.href} className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-medium underline-offset-4 hover:underline">
                      {it.link.label}
                      <ArrowUpRight aria-hidden className="size-4" />
                    </Link>
                  )}
                </article>
              ))}
            </div>
            {s.note && (
              <p data-reveal className="mt-6 text-ink-2">
                {s.note}
              </p>
            )}
          </div>
        </section>
      );
    case "steps":
      return (
        <section aria-labelledby={`${s.id}-title`} className="border-t border-line py-20 md:py-24">
          <div className="container-x">
            <SectionHeading id={`${s.id}-title`} eyebrow={s.eyebrow} title={s.title} sub={s.sub} />
            <ol className="mt-10 grid gap-4 md:grid-cols-5">
              {s.items.map((step, i) => (
                <li key={step.name} data-reveal className="rounded-2xl border border-line p-5">
                  <span className="font-mono text-xs text-signal-deep">0{i + 1}</span>
                  <h3 className="mt-2 font-semibold">{step.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-2">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      );
    case "packages": {
      const offer = services.offers.find((o) => o.id === c.offer)!;
      const showCare = c.offer === "chatbots" || c.offer === "agents";
      return (
        <section id="packages" aria-labelledby="packages-title" className="border-t border-line py-20 md:py-24">
          <div className="container-x">
            <div className="grid gap-8 md:grid-cols-[1.2fr_1fr] md:items-end">
              <SectionHeading id="packages-title" eyebrow={s.eyebrow} title={s.title} sub={s.sub} />
              <div data-reveal className="rounded-2xl border border-line p-5">
                <p className="eyebrow mb-3 text-ink-2">{s.canDoLabel}</p>
                <ul className="grid gap-2.5">
                  {offer.canDo.map((x) => (
                    <li key={x} className="flex gap-2.5">
                      <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-signal-deep" strokeWidth={2.5} />
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className={`mt-10 grid gap-5 ${offer.packages.length === 2 ? "md:grid-cols-2" : "lg:grid-cols-3"}`}>
              {offer.packages.map((p) => (
                <PackageCard key={p.id} pkg={p} offer={offer} />
              ))}
            </div>
            {showCare && (
              <div data-reveal className="mt-6 rounded-2xl border border-line p-5">
                <p className="flex items-baseline justify-between gap-3">
                  <span className="font-medium">{services.care.title}</span>
                  <span className="font-mono text-sm">{SHOW_PRICES ? services.care.price : "Monthly"}</span>
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-2">{services.care.text}</p>
              </div>
            )}
          </div>
        </section>
      );
    }
    case "demo": {
      const Demo = demoComponents[s.demo];
      return (
        <section id={s.id} aria-labelledby={`${s.id}-title`} className="on-night grain relative overflow-hidden bg-night py-20 text-fog md:py-24">
          <div aria-hidden className="dot-grid-night pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_60%)]" />
          <div className="container-x relative">
            <div className="grid gap-6 md:grid-cols-[1.3fr_1fr] md:items-end">
              <SectionHeading night id={`${s.id}-title`} eyebrow={s.eyebrow} title={s.title} sub={s.sub} />
              <p data-reveal className="rounded-2xl border border-night-line p-4 text-sm leading-relaxed text-fog-2">
                {s.label}
              </p>
            </div>
            <div className="mt-10">
              <Demo />
            </div>
          </div>
        </section>
      );
    }
    case "process":
      return <Process />;
  }
}

/** Shared layout for service and solution pages: answer-first hero, configurable sections, FAQ and contact. */
export function ServicePage({ c }: { c: ServicePageConfig }) {
  const firstDemo = c.sections.find((s) => s.type === "demo");
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(schema(c)) }} />

      <section className="pt-28 pb-16 md:pt-36 md:pb-20">
        <div className="container-x">
          <nav aria-label="Breadcrumb" className="mb-8 font-mono text-xs text-ink-2">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <Link href="/" className="hover:text-ink">
                  Home
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link href={c.breadcrumb.parent.href} className="hover:text-ink">
                  {c.breadcrumb.parent.name}
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-ink">
                {c.breadcrumb.name}
              </li>
            </ol>
          </nav>
          <p className="eyebrow mb-5 flex items-center gap-2 text-signal-deep">
            <span aria-hidden className="inline-block size-1.5 rounded-full bg-signal-deep" />
            {c.hero.eyebrow}
          </p>
          <h1 className="display max-w-4xl text-[2.9rem] leading-[0.98] sm:text-6xl md:text-7xl">{c.hero.title}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-2 md:text-xl">{c.hero.answer}</p>
          <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {c.hero.facts.map((f) => (
              <li key={f} className="flex items-center gap-2">
                <Check aria-hidden className="size-4 text-signal-deep" strokeWidth={2.5} />
                {f}
              </li>
            ))}
          </ul>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="#contact" arrow>
              {c.cta.button}
            </ButtonLink>
            {firstDemo && firstDemo.type === "demo" ? (
              <ButtonLink href={`#${firstDemo.id}`} variant="secondary">
                Try the live demo
              </ButtonLink>
            ) : (
              <ButtonLink href="#packages" variant="secondary">
                See packages
              </ButtonLink>
            )}
          </div>
        </div>
      </section>

      {c.sections.map((s, i) => (
        <Section key={i} s={s} c={c} />
      ))}

      <CtaBand title={c.cta.title} sub={c.cta.sub} cta={c.cta.button} />
      <Faq content={c.faq} />
      <Contact />
      <PageReady />
    </>
  );
}
