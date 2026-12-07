import { WhatsappIcon } from "@/components/ui/brand-icons";
import { ButtonLink } from "@/components/ui/primitives";
import { whatsappLink } from "@/content/site";

export function CtaBand({ title, sub, cta = "Discuss your project", href = "#contact" }: { title: string; sub: string; cta?: string; href?: string }) {
  return (
    <section aria-label="Start a project" className="py-6">
      <div className="container-x">
        <div
          data-reveal
          className="on-night relative flex flex-col gap-6 overflow-hidden rounded-[1.6rem] bg-night px-6 py-10 text-fog md:flex-row md:items-center md:justify-between md:px-10"
        >
          <div aria-hidden className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-[radial-gradient(circle,rgb(200_240_60/0.22),transparent_65%)]" />
          <div className="relative max-w-xl">
            <p className="display text-3xl md:text-4xl">{title}</p>
            <p className="mt-2 text-fog-2">{sub}</p>
          </div>
          <div className="relative flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={href} variant="signal" arrow>
              {cta}
            </ButtonLink>
            <a
              href={whatsappLink("Hi Inaam, I'd like to discuss a project.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/20 px-5 text-[0.95rem] font-medium hover:border-white/60"
            >
              <WhatsappIcon className="size-4" /> WhatsApp<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
