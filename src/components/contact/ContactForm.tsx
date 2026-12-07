"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, CheckCircle2, Loader2, Mail } from "lucide-react";
import { WhatsappIcon } from "@/components/ui/brand-icons";
import { buttonClass } from "@/components/ui/primitives";
import { contactCopy } from "@/content/copy";
import { mailtoLink, whatsappLink } from "@/content/site";
import { PREFILL_EVENT, readStoredPrefill, type Prefill } from "@/lib/prefill";
import { LIMITS, validateEnquiry, type Enquiry } from "@/lib/validation";

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "sent"; name: string } | { kind: "fallback"; reason: string };

const empty: Enquiry = { name: "", email: "", company: "", service: "", problem: "", details: "", budget: "" };

export function ContactForm() {
  const [v, setV] = useState<Enquiry>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Enquiry, string>>>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [touched, setTouched] = useState(false);
  const startedAt = useRef(0);
  const honeypot = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
    const apply = (p: Prefill | null) => {
      if (!p) return;
      setV((cur) => ({
        ...cur,
        service: p.service && (contactCopy.services as readonly string[]).includes(p.service) ? p.service : cur.service,
        details: p.note && !cur.details.includes(p.note) ? (cur.details ? `${cur.details}\n${p.note}` : p.note) : cur.details,
      }));
    };
    apply(readStoredPrefill());
    const onPrefill = (e: Event) => apply((e as CustomEvent<Prefill>).detail);
    window.addEventListener(PREFILL_EVENT, onPrefill);
    return () => window.removeEventListener(PREFILL_EVENT, onPrefill);
  }, []);

  const set = (k: keyof Enquiry) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const next = { ...v, [k]: e.target.value };
    setV(next);
    if (touched) setErrors(validateEnquiry(next).errors);
  };

  const summary = () =>
    `Hi Inaam,\n\nName: ${v.name}\nCompany: ${v.company || "-"}\nService: ${v.service || "-"}\nBudget: ${v.budget || "-"}\n\nProblem: ${v.problem}\n\n${v.details}`.trim();

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched(true);
    const check = validateEnquiry(v);
    setErrors(check.errors);
    if (!check.ok) {
      const first = Object.keys(check.errors)[0];
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...check.value, website: honeypot.current?.value ?? "", elapsed: Date.now() - startedAt.current }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; errors?: typeof errors };
      if (res.ok && data.ok) {
        setStatus({ kind: "sent", name: check.value.name.split(" ")[0] });
        try {
          sessionStorage.removeItem(PREFILL_EVENT);
        } catch {}
        return;
      }
      if (res.status === 422 && data.errors) {
        setErrors(data.errors);
        setStatus({ kind: "idle" });
        return;
      }
      setStatus({
        kind: "fallback",
        reason: res.status === 429 ? (data.error ?? "Too many messages.") : "The form couldn't send your message just now. Your details are kept, so you can send them in one tap:",
      });
    } catch {
      setStatus({ kind: "fallback", reason: "You seem to be offline, or the form is unavailable. Your details are kept, so you can send them in one tap:" });
    }
  };

  if (status.kind === "sent") {
    return (
      <div role="status" className="flex flex-col items-start rounded-[1.4rem] border border-line bg-paper p-8">
        <CheckCircle2 aria-hidden className="size-10 text-signal-deep" />
        <h3 className="mt-5 display text-4xl">Thanks, {status.name}.</h3>
        <p className="mt-3 max-w-md leading-relaxed text-ink-2">
          Your enquiry is in my inbox. I&apos;ll reply within 24 hours with initial thoughts and, if it&apos;s a fit, a few times for a call. If it&apos;s urgent, WhatsApp is fastest.
        </p>
        <a href={whatsappLink(`Hi Inaam, I just sent an enquiry through your website. (${v.name})`)} target="_blank" rel="noopener noreferrer" className={buttonClass("secondary", "mt-6")}>
          <WhatsappIcon className="size-4" /> Message on WhatsApp<span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
    );
  }

  const field = "mt-1.5 w-full rounded-xl border bg-paper px-4 py-3 text-[0.97rem] text-ink placeholder:text-ink-2/60 transition-colors focus:border-ink focus:outline-none";
  const err = (k: keyof Enquiry) => (errors[k] ? "border-warn" : "border-ink/15");
  const msg = (k: keyof Enquiry) =>
    errors[k] ? (
      <p id={`${k}-error`} className="mt-1.5 text-sm text-warn">
        {errors[k]}
      </p>
    ) : null;
  const aria = (k: keyof Enquiry) => ({ "aria-invalid": Boolean(errors[k]), "aria-describedby": errors[k] ? `${k}-error` : undefined });

  return (
    <form ref={formRef} onSubmit={submit} noValidate className="rounded-[1.4rem] border border-line bg-paper p-5 sm:p-8" aria-describedby="form-note">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-sm font-medium">
            Name <span aria-hidden className="text-warn">*</span>
          </label>
          <input id="name" name="name" autoComplete="name" required maxLength={LIMITS.name} value={v.name} onChange={set("name")} className={`${field} ${err("name")}`} {...aria("name")} />
          {msg("name")}
        </div>
        <div>
          <label htmlFor="email" className="text-sm font-medium">
            Business email <span aria-hidden className="text-warn">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            maxLength={LIMITS.email}
            value={v.email}
            onChange={set("email")}
            className={`${field} ${err("email")}`}
            {...aria("email")}
          />
          {msg("email")}
        </div>
        <div>
          <label htmlFor="company" className="text-sm font-medium">
            Company <span className="font-normal text-ink-2">(optional)</span>
          </label>
          <input id="company" name="company" autoComplete="organization" maxLength={LIMITS.company} value={v.company} onChange={set("company")} className={`${field} ${err("company")}`} />
        </div>
        <div>
          <label htmlFor="service" className="text-sm font-medium">
            What do you need? <span aria-hidden className="text-warn">*</span>
          </label>
          <select id="service" name="service" required value={v.service} onChange={set("service")} className={`${field} ${err("service")} appearance-none`} {...aria("service")}>
            <option value="">Choose one…</option>
            {contactCopy.services.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
          {msg("service")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="problem" className="text-sm font-medium">
            What problem should AI solve? <span aria-hidden className="text-warn">*</span>
          </label>
          <textarea
            id="problem"
            name="problem"
            required
            rows={3}
            maxLength={LIMITS.problem}
            value={v.problem}
            onChange={set("problem")}
            placeholder="e.g. Our team answers the same 20 questions on WhatsApp every day."
            className={`${field} ${err("problem")} resize-y`}
            {...aria("problem")}
          />
          {msg("problem")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="details" className="text-sm font-medium">
            Project details <span className="font-normal text-ink-2">(optional: tools you use, timeline, links)</span>
          </label>
          <textarea id="details" name="details" rows={3} maxLength={LIMITS.details} value={v.details} onChange={set("details")} className={`${field} ${err("details")} resize-y`} />
          {msg("details")}
        </div>
        <fieldset className="sm:col-span-2">
          <legend className="text-sm font-medium">
            Budget range <span className="font-normal text-ink-2">(optional)</span>
          </legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {contactCopy.budgets.map((b) => (
              <label key={b} className="cursor-pointer">
                <input type="radio" name="budget" value={b} checked={v.budget === b} onChange={set("budget")} className="peer sr-only" />
                <span className="inline-flex min-h-10 items-center rounded-full border border-ink/15 px-3.5 text-sm transition-colors peer-checked:border-ink peer-checked:bg-ink peer-checked:text-paper peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink hover:border-ink/50">
                  {b}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      {/* Honeypot: hidden from people and assistive tech, tempting to bots. */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="website">Website</label>
        <input ref={honeypot} id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      {status.kind === "fallback" && (
        <div role="alert" className="mt-6 rounded-xl border border-warn/30 bg-warn/5 p-4">
          <p className="text-sm text-ink">{status.reason}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <a href={mailtoLink(`Project enquiry: ${v.service || "general"}`, summary())} className={buttonClass("primary", "text-sm")}>
              <Mail aria-hidden className="size-4" /> Send by email
            </a>
            <a href={whatsappLink(summary())} target="_blank" rel="noopener noreferrer" className={buttonClass("secondary", "text-sm")}>
              <WhatsappIcon className="size-4" /> Send on WhatsApp<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
      )}

      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p id="form-note" className="text-sm text-ink-2">
          Your details are only used to reply to you. <a href="/privacy" className="underline underline-offset-4">Privacy</a>
        </p>
        <button type="submit" disabled={status.kind === "sending"} className={buttonClass("primary", "px-6 py-3.5")}>
          {status.kind === "sending" ? (
            <>
              <Loader2 aria-hidden className="size-4 animate-spin" /> Sending…
            </>
          ) : (
            <>
              Get my project reviewed <ArrowUpRight aria-hidden className="size-4" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
