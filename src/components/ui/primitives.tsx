import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

type Variant = "primary" | "secondary" | "ghost" | "signal" | "night";

const base =
  "group inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-[0.95rem] font-medium transition-[background-color,color,border-color,transform] duration-300 ease-out active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary: "bg-ink text-paper hover:bg-[#2a2a2e]",
  secondary: "border border-ink/20 bg-transparent text-ink hover:border-ink hover:bg-ink/[0.03]",
  ghost: "text-ink underline-offset-4 hover:underline px-0",
  signal: "bg-signal text-ink hover:bg-[#d6f86a]",
  night: "border border-white/20 text-fog hover:border-white/60",
};

export function buttonClass(variant: Variant = "primary", extra = "") {
  return `${base} ${variants[variant]} ${extra}`;
}

export function ButtonLink({
  variant = "primary",
  className = "",
  arrow = false,
  children,
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant; arrow?: boolean }) {
  return (
    <Link className={buttonClass(variant, className)} {...props}>
      {children}
      {arrow && <ArrowUpRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />}
    </Link>
  );
}

export function ExternalLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  sub,
  night = false,
  align = "left",
  id,
}: {
  eyebrow: string;
  title: string;
  sub?: string;
  night?: boolean;
  align?: "left" | "center";
  id?: string;
}) {
  return (
    <div className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      <p className={`eyebrow mb-5 flex items-center gap-2 ${align === "center" ? "justify-center" : ""} ${night ? "text-signal" : "text-signal-deep"}`}>
        <span aria-hidden className={`inline-block size-1.5 rounded-full ${night ? "bg-signal" : "bg-signal-deep"}`} />
        {eyebrow}
      </p>
      <h2 id={id} data-split className={`display text-[2.6rem] sm:text-5xl md:text-6xl ${night ? "text-fog" : "text-ink"}`}>
        {title}
      </h2>
      {sub && (
        <p data-reveal className={`mt-5 text-lg leading-relaxed ${night ? "text-fog-2" : "text-ink-2"}`}>
          {sub}
        </p>
      )}
    </div>
  );
}

export function Pill({ children, tone = "paper" }: { children: ReactNode; tone?: "paper" | "night" | "signal" }) {
  const tones = {
    paper: "border-ink/15 text-ink-2",
    night: "border-white/15 text-fog-2",
    signal: "border-transparent bg-signal text-ink",
  };
  return <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[0.7rem] tracking-wide uppercase ${tones[tone]}`}>{children}</span>;
}
