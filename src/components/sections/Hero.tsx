import type { CSSProperties } from "react";
import Image from "next/image";
import { Check } from "lucide-react";
import { ButtonLink } from "@/components/ui/primitives";
import { hero } from "@/content/copy";
import { site } from "@/content/site";
import { HeroAgentRun } from "./HeroAgentRun";

const delay = (d: string) => ({ "--d": d }) as CSSProperties;

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="grain relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24">
      <div aria-hidden className="dot-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_70%_40%,black,transparent_70%)]" />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 right-[-10%] h-[38rem] w-[38rem] rounded-full bg-[radial-gradient(circle,rgb(200_240_60/0.35),transparent_65%)] blur-2xl"
      />

      <div className="container-x relative grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10">
        <div>
          <p data-enter className="eyebrow mb-6 inline-flex items-center gap-2.5 rounded-full border border-ink/15 bg-paper/60 py-1 pr-3 pl-1 text-ink-2 backdrop-blur">
            <span className="relative shrink-0">
              <Image src="/images/inaam.jpeg" alt="" width={28} height={28} priority className="size-7 rounded-full object-cover" />
              <span aria-hidden className="absolute -right-0.5 -bottom-0.5 size-2.5 rounded-full border-2 border-paper bg-signal-deep" />
            </span>
            {(() => {
              const [name, role] = hero.eyebrow.split(" · ");
              return (
                <span>
                  <span className="max-xs:hidden">{name} · </span>
                  {role}
                </span>
              );
            })()}
          </p>

          <h1 id="hero-title" data-enter style={delay("0.05s")} className="display text-[3.1rem] leading-[0.95] xs:text-[3.6rem] sm:text-7xl xl:text-[5.6rem]">
            {hero.headline[0]} <span className="italic">{hero.headline[1]}</span>{" "}
            <span className="text-ink-2">{hero.headline[2]}</span>
          </h1>

          <p data-enter style={delay("0.15s")} className="mt-6 max-w-xl text-[1.05rem] leading-relaxed text-ink-2 sm:text-lg md:text-xl">
            {hero.sub}
          </p>

          <p data-enter style={delay("0.2s")} className="mt-4 max-w-xl text-sm leading-relaxed text-ink-2">
            {site.definition}
          </p>

          <div data-enter style={delay("0.25s")} className="mt-8 flex flex-col gap-3 xs:flex-row">
            <ButtonLink href={hero.primary.href} arrow className="px-6 py-3.5">
              {hero.primary.label}
            </ButtonLink>
            <ButtonLink href={hero.secondary.href} variant="secondary" className="px-6 py-3.5">
              {hero.secondary.label}
            </ButtonLink>
          </div>

          <ul data-enter style={delay("0.35s")} className="mt-10 grid max-w-xl gap-x-6 gap-y-2.5 text-sm text-ink-2 sm:grid-cols-2">
            {hero.proof.map((p) => (
              <li key={p} className="flex items-center gap-2">
                <Check aria-hidden className="size-4 shrink-0 text-signal-deep" strokeWidth={2.5} />
                {p}
              </li>
            ))}
          </ul>
        </div>

        <div data-enter style={delay("0.3s")}>
          <HeroAgentRun />
        </div>
      </div>
    </section>
  );
}
