/** Shared by the contact form (client) and /api/contact (server), so the rules cannot drift. */

export type Enquiry = {
  name: string;
  email: string;
  company: string;
  service: string;
  problem: string;
  details: string;
  budget: string;
};

export const LIMITS = { name: 80, email: 120, company: 120, service: 60, problem: 600, details: 3000, budget: 40 } as const;

const FREE_MAIL = /@(gmail|yahoo|hotmail|outlook|live|icloud|aol|proton(mail)?)\./i;

export function validateEnquiry(input: Partial<Record<keyof Enquiry, unknown>>) {
  const v: Enquiry = {
    name: String(input.name ?? "").trim(),
    email: String(input.email ?? "").trim(),
    company: String(input.company ?? "").trim(),
    service: String(input.service ?? "").trim(),
    problem: String(input.problem ?? "").trim(),
    details: String(input.details ?? "").trim(),
    budget: String(input.budget ?? "").trim(),
  };
  const errors: Partial<Record<keyof Enquiry, string>> = {};

  if (v.name.length < 2) errors.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email)) errors.email = "Please enter a valid email address.";
  if (!v.service) errors.service = "Please choose what you need.";
  if (v.problem.length < 10) errors.problem = "A sentence or two about the problem helps me prepare.";

  for (const [k, max] of Object.entries(LIMITS) as [keyof Enquiry, number][]) {
    if (v[k].length > max) errors[k] = `Please keep this under ${max} characters.`;
  }

  return { value: v, errors, ok: Object.keys(errors).length === 0, freeEmail: FREE_MAIL.test(v.email) };
}
