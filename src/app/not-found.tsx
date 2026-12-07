import { PageReady } from "@/components/motion/PageReady";
import { ButtonLink } from "@/components/ui/primitives";

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[70dvh] flex-col items-start justify-center pt-32 pb-20">
      <p className="eyebrow text-signal-deep">404</p>
      <h1 className="display mt-4 text-6xl md:text-7xl">This page doesn&apos;t exist.</h1>
      <p className="mt-4 max-w-md text-lg text-ink-2">The link may be old. Everything important is on the home page.</p>
      <div className="mt-8 flex gap-3">
        <ButtonLink href="/">Go home</ButtonLink>
        <ButtonLink href="/#contact" variant="secondary">
          Contact me
        </ButtonLink>
      </div>
      <PageReady />
    </section>
  );
}
