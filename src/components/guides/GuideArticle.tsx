import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import { PageReady } from "@/components/motion/PageReady";
import { Contact } from "@/components/sections/Contact";
import { CtaBand } from "@/components/sections/CtaBand";
import { Faq } from "@/components/sections/Faq";
import { SHOW_PRICES, services } from "@/content/copy";
import type { Block, Guide } from "@/content/guides/types";
import { site } from "@/content/site";
import { ids, jsonLdHtml } from "@/content/structured-data";

/** Where each offer's packages live, for links from guide pages. */
export const offerPage: Record<string, string> = {
  chatbots: "/services/ai-chatbots",
  agents: "/services/ai-agents",
  software: "/services/ai-software",
  websites: "/services/websites",
};

export function guideMetadata(g: Guide): Metadata {
  const path = `/guides/${g.slug}`;
  return {
    title: g.seo.title,
    description: g.seo.description,
    alternates: { canonical: path },
    openGraph: { type: "article", url: path, title: g.seo.title, description: g.seo.description, publishedTime: g.published, modifiedTime: g.updated },
    twitter: { card: "summary_large_image", title: g.seo.title, description: g.seo.description },
  };
}

const fmt = (d: string) => new Date(`${d}T00:00:00Z`).toLocaleDateString("en-US", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

function schema(g: Guide) {
  const url = `${site.url}/guides/${g.slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: g.title,
        description: g.seo.description,
        url,
        mainEntityOfPage: url,
        image: `${url}/opengraph-image`,
        datePublished: g.published,
        dateModified: g.updated,
        inLanguage: "en",
        author: { "@id": ids.person },
        publisher: { "@id": ids.business },
        isPartOf: { "@id": ids.website },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
          { "@type": "ListItem", position: 2, name: "Guides", item: `${site.url}/guides` },
          { "@type": "ListItem", position: 3, name: g.title, item: url },
        ],
      },
    ],
  };
}

function RenderBlock({ b }: { b: Block }) {
  switch (b.type) {
    case "p":
      return <p className="mt-5 text-[1.05rem] leading-relaxed text-ink-2">{b.text}</p>;
    case "list": {
      const List = b.ordered ? "ol" : "ul";
      return (
        <List className={`mt-5 grid gap-2.5 pl-5 text-[1.05rem] leading-relaxed text-ink-2 marker:text-signal-deep ${b.ordered ? "list-decimal" : "list-disc"}`}>
          {b.items.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </List>
      );
    }
    case "table":
      return (
        <figure className="mt-6">
          <div className="overflow-x-auto rounded-2xl border border-line">
            <table className="w-full min-w-[36rem] text-left text-[0.95rem]">
              <thead className="bg-paper-2/60">
                <tr>
                  {b.head.map((h) => (
                    <th key={h} scope="col" className="px-4 py-3.5 font-semibold">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {b.rows.map((r) => (
                  <tr key={r[0]}>
                    <th scope="row" className="px-4 py-3.5 font-medium">
                      {r[0]}
                    </th>
                    {r.slice(1).map((cell, i) => (
                      <td key={i} className="px-4 py-3.5 text-ink-2">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {b.caption && <figcaption className="mt-2 text-sm text-ink-2">{b.caption}</figcaption>}
        </figure>
      );
    case "packages": {
      const offer = services.offers.find((o) => o.id === b.offer)!;
      return (
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {offer.packages.map((p) => (
            <Link key={p.id} href={`${offerPage[b.offer]}#pkg-${p.id}`} className="group rounded-2xl border border-line p-5 transition-colors hover:border-ink/40">
              <p className="font-semibold">{p.name}</p>
              <p className="display mt-2 text-3xl">{SHOW_PRICES ? p.price : "Custom quote"}</p>
              <p className="mt-1 flex items-center gap-1.5 font-mono text-xs text-ink-2">
                <Clock aria-hidden className="size-3.5" /> {p.timeline}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink-2">{p.idealFor}</p>
            </Link>
          ))}
        </div>
      );
    }
    case "cta":
      return (
        <p className="mt-5 text-[1.05rem] leading-relaxed text-ink-2">
          {b.text}{" "}
          <Link href={b.href} className="font-medium text-ink underline underline-offset-4">
            {b.label}
          </Link>
          .
        </p>
      );
  }
}

export function GuideArticle({ g }: { g: Guide }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(schema(g)) }} />
      <article className="pt-28 pb-16 md:pt-36">
        <div className="container-x grid gap-12 lg:grid-cols-[minmax(0,1fr)_16rem]">
          <div className="max-w-3xl">
            <nav aria-label="Breadcrumb" className="mb-8 font-mono text-xs text-ink-2">
              <ol className="flex flex-wrap items-center gap-1.5">
                <li>
                  <Link href="/" className="hover:text-ink">
                    Home
                  </Link>
                </li>
                <li aria-hidden>/</li>
                <li>
                  <Link href="/guides" className="hover:text-ink">
                    Guides
                  </Link>
                </li>
                <li aria-hidden>/</li>
                <li aria-current="page" className="max-w-[40ch] truncate text-ink">
                  {g.title}
                </li>
              </ol>
            </nav>
            <h1 className="display text-[2.6rem] leading-[1] sm:text-5xl md:text-6xl">{g.title}</h1>
            <p className="mt-6 flex flex-wrap gap-x-4 gap-y-1 text-sm text-ink-2">
              <span>
                By{" "}
                <Link href="/#about" className="font-medium text-ink underline-offset-4 hover:underline">
                  {site.fullName}
                </Link>
                , {site.role}
              </span>
              <span>
                Updated <time dateTime={g.updated}>{fmt(g.updated)}</time>
              </span>
              <span>{g.readMinutes} min read</span>
            </p>

            {/* Answer-first block: the part search engines and AI assistants quote */}
            <div className="mt-8 rounded-2xl border border-signal-deep/30 bg-signal/15 p-5 md:p-6">
              <p className="eyebrow mb-2 text-signal-deep">Short answer</p>
              <p className="text-lg leading-relaxed">{g.answer}</p>
            </div>

            {g.sections.map((s) => (
              <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className="mt-14 scroll-mt-28">
                <h2 id={`${s.id}-title`} className="display text-3xl md:text-4xl">
                  {s.h2}
                </h2>
                {s.blocks.map((b, i) => (
                  <RenderBlock key={i} b={b} />
                ))}
              </section>
            ))}

            {g.related.length > 0 && (
              <section aria-labelledby="related-title" className="mt-14 rounded-2xl border border-line p-6">
                <h2 id="related-title" className="font-semibold">
                  Keep reading
                </h2>
                <ul className="mt-3 grid gap-2">
                  {g.related.map((r) => (
                    <li key={r.href}>
                      <Link href={r.href} className="inline-flex items-center gap-1.5 underline-offset-4 hover:underline">
                        {r.label}
                        <ArrowUpRight aria-hidden className="size-4" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {g.sources.length > 0 && (
            <section aria-labelledby="sources-title" className="mt-14 border-t border-line pt-8">
              <h2 id="sources-title" className="font-semibold">
                Sources
              </h2>
              <ul className="mt-3 grid gap-1.5 text-sm">
                {g.sources.map((s) => (
                  <li key={s.href}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-ink-2 underline-offset-4 hover:text-ink hover:underline">
                      {s.label}
                      <ArrowUpRight aria-hidden className="size-3.5" />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
            )}
          </div>

          {/* Contents, sticky on wide screens */}
          <aside className="hidden lg:block">
            <nav aria-label="On this page" className="sticky top-28 rounded-2xl border border-line p-5 text-sm">
              <p className="eyebrow mb-3 text-ink-2">On this page</p>
              <ol className="grid gap-2">
                {g.sections.map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className="text-ink-2 hover:text-ink">
                      {s.h2}
                    </a>
                  </li>
                ))}
                <li>
                  <a href="#faq" className="text-ink-2 hover:text-ink">
                    FAQ
                  </a>
                </li>
              </ol>
            </nav>
          </aside>
        </div>
      </article>

      <CtaBand title={g.cta.title} sub={g.cta.sub} cta={g.cta.button} />
      <Faq content={g.faq} />
      <Contact />
      <PageReady />
    </>
  );
}
