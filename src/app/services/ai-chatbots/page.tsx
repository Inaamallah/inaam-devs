import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { SupportChatDemo } from "@/components/demos/SupportChatDemo";
import { PageReady } from "@/components/motion/PageReady";
import { Contact } from "@/components/sections/Contact";
import { CtaBand } from "@/components/sections/CtaBand";
import { Faq } from "@/components/sections/Faq";
import { Process } from "@/components/sections/Process";
import { PackageCard } from "@/components/sections/Services";
import { ButtonLink, SectionHeading } from "@/components/ui/primitives";
import { SHOW_PRICES, services } from "@/content/copy";
import { projects } from "@/content/projects";
import { chatbotPage as c } from "@/content/services/ai-chatbots";
import { site } from "@/content/site";
import { ids, jsonLdHtml } from "@/content/structured-data";

const path = `/services/${c.slug}`;
const offer = services.offers.find((o) => o.id === "chatbots")!;
const infobot = projects.find((p) => p.slug === "bu-infobot")!;

export const metadata: Metadata = {
  title: c.seo.title,
  description: c.seo.description,
  alternates: { canonical: path },
  openGraph: { type: "website", url: path, title: `${c.seo.title} | ${site.brand}`, description: c.seo.description },
  twitter: { card: "summary_large_image", title: `${c.seo.title} | ${site.brand}`, description: c.seo.description },
};

function schema() {
  const url = `${site.url}${path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: "AI chatbot development",
        serviceType: "AI chatbot development",
        description: c.hero.answer,
        url,
        provider: { "@id": ids.business },
        areaServed: "Worldwide",
        audience: { "@type": "BusinessAudience", name: "Small businesses and startups" },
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
          { "@type": "ListItem", position: 2, name: "Services", item: `${site.url}/#services` },
          { "@type": "ListItem", position: 3, name: "AI chatbots", item: url },
        ],
      },
    ],
  };
}

export default function AiChatbotsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(schema()) }} />

      {/* Hero: the plain answer sits right under the H1 so search and AI answers can quote it. */}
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
                <Link href="/#services" className="hover:text-ink">
                  Services
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-ink">
                AI chatbots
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
            <ButtonLink href="#demo" variant="secondary">
              Try the live demo
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* Who it's for */}
      <section aria-labelledby="industries-title" className="border-t border-line py-20 md:py-24">
        <div className="container-x">
          <SectionHeading id="industries-title" eyebrow={c.industries.eyebrow} title={c.industries.title} sub={c.industries.sub} />
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {c.industries.items.map((it) => (
              <article key={it.name} data-reveal className="flex flex-col rounded-[1.4rem] border border-line bg-paper-2/40 p-6 md:p-7">
                <h3 className="text-xl font-semibold tracking-tight">{it.name}</h3>
                <p className="mt-3 leading-relaxed text-ink-2">{it.text}</p>
                {"proof" in it && it.proof && (
                  <Link href={it.proof.href} className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium underline-offset-4 hover:underline">
                    {it.proof.label}
                    <ArrowUpRight aria-hidden className="size-4" />
                  </Link>
                )}
              </article>
            ))}
          </div>
          <p data-reveal className="mt-6 text-ink-2">
            {c.industries.note}
          </p>
        </div>
      </section>

      {/* Packages: same data and cards as the homepage, so prices never drift */}
      <section id="packages" aria-labelledby="packages-title" className="border-t border-line py-20 md:py-24">
        <div className="container-x">
          <div className="grid gap-8 md:grid-cols-[1.2fr_1fr] md:items-end">
            <SectionHeading id="packages-title" eyebrow={c.packagesIntro.eyebrow} title={c.packagesIntro.title} sub={c.packagesIntro.sub} />
            <div data-reveal className="rounded-2xl border border-line p-5">
              <p className="eyebrow mb-3 text-ink-2">Every chatbot can</p>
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
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {offer.packages.map((p) => (
              <PackageCard key={p.id} pkg={p} offer={offer} />
            ))}
          </div>
          <div data-reveal className="mt-6 rounded-2xl border border-line p-5">
            <p className="flex items-baseline justify-between gap-3">
              <span className="font-medium">{services.care.title}</span>
              <span className="font-mono text-sm">{SHOW_PRICES ? services.care.price : "Monthly"}</span>
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-ink-2">{services.care.text}</p>
          </div>
        </div>
      </section>

      {/* How it answers */}
      <section aria-labelledby="how-title" className="border-t border-line py-20 md:py-24">
        <div className="container-x">
          <SectionHeading id="how-title" eyebrow={c.how.eyebrow} title={c.how.title} sub={c.how.sub} />
          <ol className="mt-10 grid gap-4 md:grid-cols-5">
            {c.how.steps.map((s, i) => (
              <li key={s.name} data-reveal className="rounded-2xl border border-line p-5">
                <span className="font-mono text-xs text-signal-deep">0{i + 1}</span>
                <h3 className="mt-2 font-semibold">{s.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-2">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Live demo */}
      <section id="demo" aria-labelledby="demo-title" className="on-night grain relative overflow-hidden bg-night py-20 text-fog md:py-24">
        <div aria-hidden className="dot-grid-night pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_60%)]" />
        <div className="container-x relative">
          <div className="grid gap-6 md:grid-cols-[1.3fr_1fr] md:items-end">
            <SectionHeading night id="demo-title" eyebrow={c.demo.eyebrow} title={c.demo.title} sub={c.demo.sub} />
            <p data-reveal className="rounded-2xl border border-night-line p-4 text-sm leading-relaxed text-fog-2">
              {c.demo.label}
            </p>
          </div>
          <div className="mt-10">
            <SupportChatDemo />
          </div>
        </div>
      </section>

      {/* Proof */}
      <section aria-labelledby="proof-title" className="border-t border-line py-20 md:py-24">
        <div className="container-x">
          <SectionHeading id="proof-title" eyebrow={c.proof.eyebrow} title={c.proof.title} sub={c.proof.sub} />
          <div data-reveal className="mt-10 rounded-[1.6rem] border border-line bg-paper-2/40 p-6 md:p-8">
            <h3 className="text-xl font-semibold tracking-tight">
              {infobot.name}: {infobot.oneLiner}
            </h3>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {(infobot.evidence ?? []).map((e) => (
                <div key={e.label} className="rounded-2xl border border-line bg-paper p-5">
                  <p className="display text-4xl">{e.value}</p>
                  <p className="mt-1 font-medium">{e.label}</p>
                  {e.note && <p className="mt-0.5 text-sm text-ink-2">{e.note}</p>}
                </div>
              ))}
            </div>
            {infobot.evidenceNote && <p className="mt-5 max-w-3xl text-sm leading-relaxed text-ink-2">{infobot.evidenceNote}</p>}
            <Link href={`/work/${infobot.slug}`} className="mt-5 inline-flex items-center gap-1.5 font-medium underline-offset-4 hover:underline">
              Read the BU InfoBot case study
              <ArrowUpRight aria-hidden className="size-4" />
            </Link>
            <Link href="/guides/stop-chatbot-hallucinations" className="mt-3 ml-0 flex items-center gap-1.5 font-medium underline-offset-4 hover:underline sm:ml-6 sm:inline-flex">
              How to stop a chatbot from making things up
              <ArrowUpRight aria-hidden className="size-4" />
            </Link>
          </div>
          <ul className="mt-5 grid gap-3 md:grid-cols-2">
            {c.proof.more.map((m) => (
              <li key={m.href}>
                <Link href={m.href} data-reveal className="flex items-center justify-between gap-3 rounded-2xl border border-line p-5 hover:border-ink/40">
                  {m.label}
                  <ArrowUpRight aria-hidden className="size-4 shrink-0" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Build vs subscribe */}
      <section aria-labelledby="compare-title" className="border-t border-line py-20 md:py-24">
        <div className="container-x">
          <SectionHeading id="compare-title" eyebrow={c.compare.eyebrow} title={c.compare.title} sub={c.compare.sub} />
          <div data-reveal className="mt-10 overflow-x-auto rounded-2xl border border-line">
            <table className="w-full min-w-[40rem] text-left text-[0.95rem]">
              <thead className="bg-paper-2/60">
                <tr>
                  {c.compare.columns.map((col, i) => (
                    <th key={i} scope="col" className="px-5 py-4 font-semibold">
                      {col || <span className="sr-only">Compare</span>}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {c.compare.rows.map(([label, sub, custom]) => (
                  <tr key={label}>
                    <th scope="row" className="px-5 py-4 font-medium">
                      {label}
                    </th>
                    <td className="px-5 py-4 text-ink-2">{sub}</td>
                    <td className="px-5 py-4">{custom}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p data-reveal className="mt-6 max-w-3xl leading-relaxed text-ink-2">
            <span className="font-medium text-ink">My honest advice: </span>
            {c.compare.verdict}
          </p>
          <Link href="/guides/ai-chatbot-cost" className="mt-4 inline-flex items-center gap-1.5 font-medium underline-offset-4 hover:underline">
            Read the full guide: how much an AI chatbot costs in 2026
            <ArrowUpRight aria-hidden className="size-4" />
          </Link>
        </div>
      </section>

      <Process />
      <CtaBand title={c.cta.title} sub={c.cta.sub} cta={c.cta.button} />
      <Faq content={c.faq} />
      <Contact />
      <PageReady />
    </>
  );
}
