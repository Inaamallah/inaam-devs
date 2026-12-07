import { Plus } from "lucide-react";
import { SectionHeading } from "@/components/ui/primitives";
import { faq } from "@/content/copy";

/** Native <details>: accessible, works without JS, and searchable with the browser's find. */
export function Faq() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.items.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })),
  };

  return (
    <section id="faq" aria-labelledby="faq-title" className="border-t border-line py-20 md:py-28">
      <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHeading id="faq-title" eyebrow={faq.eyebrow} title={faq.title} />
        <div className="divide-y divide-line border-y border-line">
          {faq.items.map((item) => (
            <details key={item.q} data-reveal className="group py-1">
              <summary className="flex min-h-14 items-center justify-between gap-6 py-4 text-left text-lg font-medium">
                {item.q}
                <span className="grid size-8 shrink-0 place-items-center rounded-full border border-ink/15 transition-[transform,background-color] duration-300 group-open:rotate-45 group-open:bg-signal">
                  <Plus aria-hidden className="size-4" />
                </span>
              </summary>
              <p className="max-w-2xl pr-10 pb-6 leading-relaxed text-ink-2">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </section>
  );
}
