import type { Flow } from "@/content/projects";

/** Architecture as a left-to-right (desktop) / top-to-bottom (mobile) pipeline. Pure markup, readable by screen readers as a list. */
export function FlowDiagram({ flow, night = false, stepHeading = "h3" }: { flow: Flow; night?: boolean; stepHeading?: "h3" | "h4" }) {
  const Step = stepHeading;
  return (
    <ol className="grid gap-2 sm:grid-flow-col sm:auto-cols-fr sm:gap-0" aria-label="How it works, step by step">
      {flow.map((step, i) => (
        <li key={step.label} className="relative flex items-stretch sm:flex-col">
          <div
            data-reveal
            className={`relative z-10 flex-1 rounded-xl border p-3 sm:mr-3 ${night ? "border-night-line bg-night-2" : "border-line bg-paper"}`}
          >
            <p className={`font-mono text-[0.65rem] ${night ? "text-signal" : "text-signal-deep"}`}>{String(i + 1).padStart(2, "0")}</p>
            <Step className="mt-1 text-[0.92rem] font-medium">{step.label}</Step>
            <p className={`mt-0.5 text-[0.8rem] leading-snug ${night ? "text-fog-2" : "text-ink-2"}`}>{step.detail}</p>
          </div>
          {i < flow.length - 1 && (
            <span
              aria-hidden
              className={`absolute top-1/2 right-0 hidden h-px w-3 sm:block ${night ? "bg-signal/60" : "bg-ink/30"}`}
            />
          )}
        </li>
      ))}
    </ol>
  );
}
