import Image from "next/image";
import { FlaskConical, Handshake, Layers, MessageSquareText, ScrollText, Target } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/brand-icons";
import { SectionHeading } from "@/components/ui/primitives";
import { about, why } from "@/content/copy";
import { site } from "@/content/site";

const icons = [Target, MessageSquareText, FlaskConical, Layers, Handshake, ScrollText];

export function Why() {
  return (
    <section id="why" aria-labelledby="why-title" className="on-night bg-night py-20 text-fog md:py-28">
      <div className="container-x">
        <SectionHeading night id="why-title" eyebrow={why.eyebrow} title={why.title} />
        <ul className="mt-12 grid gap-px overflow-hidden rounded-[1.4rem] border border-night-line bg-night-line sm:grid-cols-2 lg:grid-cols-3">
          {why.items.map((item, i) => {
            const Icon = icons[i];
            return (
              <li key={item.title} data-reveal className="group bg-night p-6 transition-colors duration-500 hover:bg-night-2 md:p-8">
                <Icon aria-hidden className="size-6 text-signal transition-transform duration-500 group-hover:-translate-y-0.5" />
                <h3 className="mt-5 text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 leading-relaxed text-fog-2">{item.text}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="py-20 md:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div data-reveal className="relative mx-auto w-full max-w-sm lg:mx-0">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[1.6rem] bg-night">
            <Image
              src="/images/inaam.jpeg"
              alt="Portrait of Inaamallah Sarfraz"
              fill
              sizes="(min-width: 1024px) 24rem, 90vw"
              className="object-cover object-[50%_30%]"
            />
          </div>
          <div className="absolute -right-3 -bottom-4 rounded-2xl border border-line bg-paper px-4 py-3 shadow-[0_20px_40px_-24px_rgb(18_18_20/0.4)] sm:-right-6">
            <p className="font-mono text-[0.65rem] text-ink-2 uppercase">Working hours</p>
            <p className="text-sm font-medium">Mon–Sat · {site.timezone}</p>
          </div>
        </div>

        <div>
          <p className="eyebrow mb-5 flex items-center gap-2 text-signal-deep">
            <span aria-hidden className="inline-block size-1.5 rounded-full bg-signal-deep" />
            {about.eyebrow}
          </p>
          <h2 id="about-title" data-split className="display text-5xl md:text-6xl">
            {about.title}
          </h2>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink-2">
            {about.paragraphs.map((p) => (
              <p key={p} data-reveal>
                {p}
              </p>
            ))}
          </div>

          <dl data-reveal className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
            {about.facts.map((f) => (
              <div key={f.label} className="bg-paper p-4">
                <dt className="font-mono text-[0.68rem] text-ink-2 uppercase">{f.label}</dt>
                <dd className="mt-1 font-medium">{f.value}</dd>
              </div>
            ))}
          </dl>

          <div data-reveal className="mt-6">
            <p className="font-mono text-[0.68rem] text-ink-2 uppercase">Tools I build with</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {about.stack.map((s) => (
                <li key={s} className="rounded-full border border-ink/15 px-3 py-1 text-sm">
                  {s}
                </li>
              ))}
            </ul>
          </div>

          <div data-reveal className="mt-8 flex flex-wrap gap-3">
            <a
              href={site.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-ink/20 px-4 text-sm font-medium hover:border-ink"
            >
              <LinkedinIcon className="size-4" /> LinkedIn<span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a
              href={site.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-ink/20 px-4 text-sm font-medium hover:border-ink"
            >
              <GithubIcon className="size-4" /> GitHub<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
