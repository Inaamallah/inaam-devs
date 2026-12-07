import { guardDemo, json, readJson } from "@/lib/api";
import { qualifyLead } from "@/lib/demos";

export async function POST(req: Request) {
  const limited = guardDemo(req, "lead", 12);
  if (limited) return limited;
  const body = await readJson<{ enquiry?: string }>(req);
  const enquiry = String(body?.enquiry ?? "").trim().slice(0, 1200);
  if (enquiry.length < 4) return json({ error: "Write an enquiry for the agent to qualify." }, 400);
  return json(await qualifyLead(enquiry));
}
