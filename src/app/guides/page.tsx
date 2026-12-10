import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageReady } from "@/components/motion/PageReady";
import { guides, guidesIndex as gi } from "@/content/guides";

export const metadata: Metadata = {
  title: gi.seo.title,
  description: gi.seo.description,
  alternates: { canonical: "/guides" },
  openGraph: { url: "/guides", title: gi.seo.title, description: gi.seo.description },
};

export default function GuidesIndex() {
  return (
    <>
      <section className="pt-28 pb-20 md:pt-36 md:pb-28">
        <div className="container-x">
          <p className="eyebrow mb-5 flex items-center gap-2 text-signal-deep">
            <span aria-hidden className="inline-block size-1.5 rounded-full bg-signal-deep" />
            {gi.eyebrow}
          </p>
          <h1 className="display max-w-3xl text-[2.9rem] leading-[0.98] sm:text-6xl">{gi.title}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-2">{gi.sub}</p>
          <ul className="mt-12 grid gap-5 md:grid-cols-2">
            {guides.map((g) => (
              <li key={g.slug}>
                <Link href={`/guides/${g.slug}`} className="group flex h-full flex-col rounded-[1.4rem] border border-line p-6 transition-colors hover:border-ink/40 md:p-7">
                  <h2 className="text-2xl font-semibold tracking-tight">{g.title}</h2>
                  <p className="mt-3 leading-relaxed text-ink-2">{g.seo.description}</p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-medium">
                    Read the guide · {g.readMinutes} min
                    <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <PageReady />
    </>
  );
}
