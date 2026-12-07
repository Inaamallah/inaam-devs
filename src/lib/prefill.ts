"use client";

/** Lets any CTA pre-select the service and a note in the contact form before scrolling to it. */
export type Prefill = { service?: string; note?: string };

export const PREFILL_EVENT = "enquiry:prefill";

export function prefillEnquiry(p: Prefill) {
  try {
    sessionStorage.setItem(PREFILL_EVENT, JSON.stringify(p));
  } catch {
    /* storage may be blocked; the event still works */
  }
  window.dispatchEvent(new CustomEvent<Prefill>(PREFILL_EVENT, { detail: p }));
}

export function readStoredPrefill(): Prefill | null {
  try {
    const raw = sessionStorage.getItem(PREFILL_EVENT);
    return raw ? (JSON.parse(raw) as Prefill) : null;
  } catch {
    return null;
  }
}
