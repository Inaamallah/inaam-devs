import Link from "next/link";
import { ArrowUpRight, Hammer } from "lucide-react";
import { GithubIcon } from "@/components/ui/brand-icons";
import { Pill, SectionHeading } from "@/components/ui/primitives";
import { FlowDiagram } from "@/components/work/FlowDiagram";
import { inProgress, projects } from "@/content/projects";

export function Projects() {
  const [featured, ...rest] = projects;

  return (
    <section id="projects" aria-labelledby="projects-title" className="border-t border-line py-20 md:py-28">
      <div className="container-x">
        <SectionHeading
          id="projects-title"
          eyebrow="Selected projects"
          title="Proof, not promises"
          sub="Real systems I designed and built, labelled honestly: these are university and personal projects, not client work, and each one shows a skill your project needs."
        />

        {/* Featured case study */}
        <article data-reveal className="group relative mt-12 overflow-hidden rounded-[1.6rem] border border-line bg-paper-2/50 p-6 md:p-10">
          <div className="flex flex-wrap items-center gap-2">
            <Pill tone="signal">Featured</Pill>
            <Pill>{featured.label}</Pill>
            <Pill>{featured.kind}</Pill>
          </div>
          <div className="mt-6 grid gap-10 lg:grid-cols-[1.1fr_1fr]">
            <div>
              <h3 className="display text-4xl md:text-5xl">{featured.name}</h3>
              <p className="mt-4 text-lg leading-relaxed text-ink-2">{featured.oneLiner}</p>
              <p className="mt-4 leading-relaxed text-ink-2">{featured.forBusiness}</p>
              <Link
                href={`/work/${featured.slug}`}
                className="mt-7 inline-flex items-center gap-2 border-b border-ink pb-0.5 font-medium transition-[gap] duration-300 hover:gap-3"
              >
                Read the case study <ArrowUpRight aria-hidden className="size-4" />
              </Link>
            </div>
            <div>
              <dl className="grid grid-cols-2 gap-3">
                {featured.evidence?.map((e) => (
                  <div key={e.label} className="rounded-2xl border border-line bg-paper p-4">
                    <dt className="text-sm text-ink-2">{e.label}</dt>
                    <dd className="display mt-1 text-4xl">{e.value}</dd>
                    {e.note && <dd className="mt-1 font-mono text-[0.68rem] text-ink-2">{e.note}</dd>}
                  </div>
                ))}
              </dl>
              <p className="mt-3 text-xs leading-relaxed text-ink-2">Measured with DeepEval, using Claude Sonnet as the judge. The full results, including the weak spots, are in the case study.</p>
            </div>
          </div>
          <div className="mt-10">
            <FlowDiagram flow={featured.flow} stepHeading="h4" />
          </div>
        </article>

        {/* Other projects */}
        <div className="mt-5 grid gap-5 md:grid-cols-3">
          {rest.map((p) => {
            const github = p.links.find((l) => l.href.includes("github.com"));
            return (
              <article
                key={p.slug}
                data-reveal
                className="group relative flex flex-col rounded-[1.4rem] border border-line bg-paper p-6 transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:shadow-[0_24px_60px_-34px_rgb(18_18_20/0.35)]"
              >
                <div className="flex flex-wrap gap-2">
                  <Pill>{p.label}</Pill>
                </div>
                <p className="mt-5 font-mono text-[0.7rem] text-signal-deep uppercase">{p.kind}</p>
                <h3 className="mt-1 text-2xl font-semibold tracking-tight">
                  <Link href={`/work/${p.slug}`} className="after:absolute after:inset-0 after:rounded-[1.4rem]">
                    {p.name}
                  </Link>
                </h3>
                <p className="mt-3 leading-relaxed text-ink-2">{p.oneLiner}</p>
                <p className="mt-4 text-sm text-ink-2">{p.tech.slice(0, 4).join(" · ")}</p>
                <div className="mt-auto flex items-center justify-between pt-6 text-sm font-medium">
                  <span className="inline-flex items-center gap-1.5">
                    Case study <ArrowUpRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                  {github && (
                    <a
                      href={github.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="relative z-10 inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-ink-2 hover:text-ink"
                    >
                      <GithubIcon className="size-4" /> Code<span className="sr-only"> for {p.name} on GitHub (opens in a new tab)</span>
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        <aside data-reveal className="mt-5 flex flex-col gap-3 rounded-2xl border border-dashed border-ink/20 p-5 sm:flex-row sm:items-center">
          <Hammer aria-hidden className="size-5 shrink-0 text-ink-2" />
          <p className="text-[0.95rem] leading-relaxed text-ink-2">
            <span className="font-medium text-ink">Currently building · {inProgress.name}.</span> {inProgress.text}
          </p>
          <a href={inProgress.href} target="_blank" rel="noopener noreferrer" className="shrink-0 text-sm font-medium underline underline-offset-4">
            Follow on GitHub<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </aside>
      </div>
    </section>
  );
}
