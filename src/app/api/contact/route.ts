import { json, readJson } from "@/lib/api";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { validateEnquiry, type Enquiry } from "@/lib/validation";
import { site } from "@/content/site";

type Body = Partial<Enquiry> & { website?: string; elapsed?: number; page?: string };

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(req: Request) {
  const limit = rateLimit(`contact:${clientIp(req)}`, 5, 60 * 60_000);
  if (!limit.ok) return json({ error: "Too many messages from this connection. Please email or WhatsApp me instead." }, 429);

  const body = await readJson<Body>(req, 12_000);
  if (!body) return json({ error: "Invalid request." }, 400);

  // Bots: hidden field filled, or the form submitted faster than a human could type.
  if (body.website || (typeof body.elapsed === "number" && body.elapsed < 2500)) return json({ ok: true });

  const { value, errors, ok } = validateEnquiry(body);
  if (!ok) return json({ error: "Please check the highlighted fields.", errors }, 422);

  const key = process.env.RESEND_API_KEY;
  if (!key) return json({ error: "not-configured" }, 503);

  const rows: [string, string][] = [
    ["Name", value.name],
    ["Email", value.email],
    ["Company", value.company || "-"],
    ["Service", value.service],
    ["Budget", value.budget || "-"],
    ["Problem", value.problem],
    ["Details", value.details || "-"],
  ];

  const html = `<div style="font-family:system-ui,sans-serif;max-width:640px">
<h2 style="margin:0 0 12px">New project enquiry</h2>
<table cellpadding="8" style="border-collapse:collapse;width:100%">${rows
    .map(([k, v]) => `<tr><td style="vertical-align:top;color:#666;width:110px;border-bottom:1px solid #eee">${k}</td><td style="border-bottom:1px solid #eee;white-space:pre-wrap">${esc(v)}</td></tr>`)
    .join("")}</table>
<p style="color:#888;font-size:12px">Sent from ${esc(site.url)}. Reply to this email to answer ${esc(value.name)} directly.</p></div>`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL ?? "Website enquiry <onboarding@resend.dev>",
        to: [process.env.CONTACT_TO_EMAIL ?? site.contact.email],
        reply_to: value.email,
        subject: `New enquiry: ${value.service} from ${value.name}${value.company ? ` (${value.company})` : ""}`,
        html,
        text: rows.map(([k, v]) => `${k}: ${v}`).join("\n\n"),
      }),
      signal: AbortSignal.timeout(15_000),
    });
    if (!res.ok) {
      console.error("resend", res.status, await res.text().catch(() => ""));
      return json({ error: "send-failed" }, 502);
    }
    return json({ ok: true });
  } catch (e) {
    console.error("contact", e);
    return json({ error: "send-failed" }, 502);
  }
}
