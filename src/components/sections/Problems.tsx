import { ArrowRight } from "lucide-react";
import { Pill, SectionHeading } from "@/components/ui/primitives";
import { problems } from "@/content/copy";

const kindLabel: Record<(typeof problems.items)[number]["kind"], string> = {
  chatbot: "Chatbot",
  agent: "AI agent",
  software: "AI software",
  website: "Website",
};

export function Problems() {
  return (
    <section id="problems" aria-labelledby="problems-title" className="border-t border-line py-20 md:py-28">
      <div className="container-x">
        <SectionHeading id="problems-title" eyebrow={problems.eyebrow} title={problems.title} sub={problems.sub} />

        <div className="mt-12 hidden grid-cols-[1.1fr_1.3fr_1fr] gap-6 border-b border-line pb-3 font-mono text-[0.7rem] tracking-wide text-ink-2 uppercase md:grid">
          <span>Business problem</span>
          <span>Solution</span>
          <span>What changes</span>
        </div>

        <ul className="md:divide-y md:divide-line">
          {problems.items.map((item, i) => (
            <li
              key={item.problem}
              data-reveal
              className="group mt-4 grid gap-3 rounded-2xl border border-line bg-paper-2/40 p-5 transition-colors duration-300 md:mt-0 md:grid-cols-[1.1fr_1.3fr_1fr] md:items-center md:gap-6 md:rounded-none md:border-0 md:bg-transparent md:px-0 md:py-6 md:hover:bg-paper-2/50"
            >
              <p className="flex gap-3 text-lg leading-snug font-medium">
                <span className="font-mono text-xs text-ink-2 md:pt-1.5">{String(i + 1).padStart(2, "0")}</span>
                {item.problem}
              </p>
              <div className="flex items-start gap-3 md:items-center">
                <ArrowRight aria-hidden className="mt-1 size-4 shrink-0 text-signal-deep transition-transform duration-300 group-hover:translate-x-1 md:mt-0" />
                <div>
                  <Pill>{kindLabel[item.kind]}</Pill>
                  <p className="mt-2 leading-relaxed text-ink-2">{item.solution}</p>
                </div>
              </div>
              <p className="border-l-2 border-signal pl-3 text-[0.95rem] leading-relaxed">{item.benefit}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
