import type { CSSProperties } from "react";
import { PageReady } from "@/components/motion/PageReady";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, TriangleAlert } from "lucide-react";
import { CtaBand } from "@/components/sections/CtaBand";
import { Pill } from "@/components/ui/primitives";
import { FlowDiagram } from "@/components/work/FlowDiagram";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import { caseStudyGraph, jsonLdHtml } from "@/content/structured-data";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: p.seo.title,
    description: p.seo.description,
    alternates: { canonical: `/work/${p.slug}` },
    openGraph: { type: "article", title: `${p.name}: case study`, description: p.seo.description, url: `/work/${p.slug}` },
    twitter: { card: "summary_large_image", title: `${p.name}: case study`, description: p.seo.description },
  };
}

export default async function CaseStudy(props: PageProps<"/work/[slug]">) {
  const { slug } = await props.params;
  const index = projects.findIndex((x) => x.slug === slug);
  if (index === -1) notFound();
  const p = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <article className="pt-28 md:pt-36">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(caseStudyGraph(p)) }} />
      <header className="container-x">
        <Link href="/#projects" className="inline-flex items-center gap-2 text-sm text-ink-2 hover:text-ink">
          <ArrowLeft aria-hidden className="size-4" /> All projects
        </Link>
        <div className="mt-8 flex flex-wrap gap-2">
          <Pill>{p.label}</Pill>
          <Pill>{p.kind}</Pill>
        </div>
        <h1 data-enter className="display mt-5 text-6xl md:text-8xl">
          {p.name}
        </h1>
        <p data-enter style={{ "--d": "0.12s" } as CSSProperties} className="mt-6 max-w-2xl text-xl leading-relaxed text-ink-2">
          {p.oneLiner}
        </p>
        {p.built && (
          <p className="mt-4 font-mono text-xs text-ink-2">
            Built <time dateTime={p.built.date}>{p.built.label}</time> · by {site.fullName}
          </p>
        )}
        <div data-enter style={{ "--d": "0.22s" } as CSSProperties} className="mt-8 flex flex-wrap gap-3">
          {p.links.map((l) =>
            l.href.startsWith("http") ? (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-ink/20 px-4 text-sm font-medium hover:border-ink"
              >
                {l.label} <ArrowUpRight aria-hidden className="size-4" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            ) : (
              <Link key={l.href} href={l.href} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-ink/20 px-4 text-sm font-medium hover:border-ink">
                {l.label}
              </Link>
            ),
          )}
        </div>
      </header>

      {p.evidence && (
        <section aria-labelledby="results" className="container-x mt-16">
          <h2 id="results" className="eyebrow text-signal-deep">
            Measured results
          </h2>
          <dl className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
            {p.evidence.map((e) => (
              <div key={e.label} data-reveal className="rounded-2xl border border-line bg-paper-2/50 p-5">
                <dt className="text-sm text-ink-2">{e.label}</dt>
                <dd className="display mt-1 text-5xl">{e.value}</dd>
                {e.note && <dd className="mt-1 font-mono text-[0.68rem] text-ink-2">{e.note}</dd>}
              </div>
            ))}
          </dl>
          {p.evidenceNote && (
            <p data-reveal className="mt-4 max-w-3xl leading-relaxed text-ink-2">
              {p.evidenceNote}
            </p>
          )}
        </section>
      )}

      {!p.evidence && p.facts && (
        <section aria-labelledby="facts" className="container-x mt-16">
          <h2 id="facts" className="eyebrow text-signal-deep">
            At a glance
          </h2>
          <dl className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
            {p.facts.map((f) => (
              <div key={f.label} data-reveal className="rounded-2xl border border-line bg-paper-2/50 p-5">
                <dt className="text-sm text-ink-2">{f.label}</dt>
                <dd className="display mt-1 text-5xl">{f.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      <div className="container-x mt-16 grid gap-12 border-t border-line pt-16 lg:grid-cols-2">
        <section aria-labelledby="problem">
          <h2 id="problem" className="eyebrow text-signal-deep">
            The problem
          </h2>
          <p data-reveal className="mt-4 text-lg leading-relaxed">
            {p.problem}
          </p>
        </section>
        <section aria-labelledby="solution">
          <h2 id="solution" className="eyebrow text-signal-deep">
            The solution
          </h2>
          <p data-reveal className="mt-4 text-lg leading-relaxed">
            {p.solution}
          </p>
        </section>
      </div>

      <section aria-labelledby="how" className="on-night mt-16 bg-night py-16 text-fog">
        <div className="container-x">
          <h2 id="how" className="eyebrow text-signal">
            How it works
          </h2>
          <div className="mt-6">
            <FlowDiagram flow={p.flow} night />
          </div>
        </div>
      </section>

      {p.decisions && (
        <section aria-labelledby="decisions" className="container-x pt-16">
          <h2 id="decisions" className="eyebrow text-signal-deep">
            Design decisions
          </h2>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-ink-2">Why it&apos;s built this way, and what each choice protects against.</p>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {p.decisions.map((d) => (
              <article key={d.title} data-reveal className="rounded-2xl border border-line p-6">
                <h3 className="text-lg font-semibold tracking-tight">{d.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-2">{d.text}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      {p.testing && (
        <section aria-labelledby="testing" className="container-x pt-16">
          <h2 id="testing" className="eyebrow text-signal-deep">
            How it was tested
          </h2>
          <p className="mt-3 max-w-3xl text-lg leading-relaxed">{p.testing.summary}</p>
          {p.testing.items.length > 0 && (
            <ul className="mt-5 grid max-w-3xl gap-3">
              {p.testing.items.map((t) => (
                <li key={t} data-reveal className="flex gap-3 leading-relaxed text-ink-2">
                  <Check aria-hidden className="mt-1 size-4 shrink-0 text-signal-deep" strokeWidth={2.5} />
                  {t}
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      <div className="container-x grid gap-12 py-16 lg:grid-cols-[1.2fr_1fr]">
        <section aria-labelledby="features">
          <h2 id="features" className="eyebrow text-signal-deep">
            Key features
          </h2>
          <ul className="mt-5 grid gap-3">
            {p.features.map((f) => (
              <li key={f} data-reveal className="flex gap-3 text-[1.05rem]">
                <Check aria-hidden className="mt-1 size-4 shrink-0 text-signal-deep" strokeWidth={2.5} />
                {f}
              </li>
            ))}
          </ul>
        </section>
        <div className="space-y-10">
          <section aria-labelledby="tech">
            <h2 id="tech" className="eyebrow text-signal-deep">
              Built with
            </h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {p.tech.map((t) => (
                <li key={t} className="rounded-full border border-ink/15 px-3 py-1 text-sm">
                  {t}
                </li>
              ))}
            </ul>
          </section>
          <section aria-labelledby="limits" className="rounded-2xl border border-line p-5">
            <h2 id="limits" className="flex items-center gap-2 font-medium">
              <TriangleAlert aria-hidden className="size-4 text-warn" /> Honest limits
            </h2>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-ink-2">
              {p.limits.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </section>
          <section aria-labelledby="for-you" className="rounded-2xl border border-signal/30 bg-signal/10 p-5">
            <h2 id="for-you" className="font-medium">
              What this means for your business
            </h2>
            <p className="mt-2 leading-relaxed">{p.forBusiness}</p>
          </section>
        </div>
      </div>

      <CtaBand href="/#contact" title="Want something like this for your business?" sub="Tell me what you'd like it to do. I'll reply within 24 hours." />

      <nav aria-label="Next case study" className="container-x py-16">
        <Link href={`/work/${next.slug}`} className="group flex items-center justify-between gap-6 border-y border-line py-8">
          <span>
            <span className="eyebrow block text-ink-2">Next project</span>
            <span className="display mt-2 block text-4xl md:text-5xl">{next.name}</span>
          </span>
          <ArrowRight aria-hidden className="size-8 transition-transform duration-300 group-hover:translate-x-2" />
        </Link>
      </nav>
      <PageReady />
    </article>
  );
}
