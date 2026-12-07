import { guardDemo, json, readJson } from "@/lib/api";
import { supportReply, type Turn } from "@/lib/demos";

export async function POST(req: Request) {
  const limited = guardDemo(req, "support");
  if (limited) return limited;
  const body = await readJson<{ messages?: Turn[] }>(req);
  const messages = (body?.messages ?? [])
    .filter((m) => (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .slice(-10)
    .map((m) => ({ role: m.role, content: m.content.slice(0, 500) }));
  if (!messages.length || messages[messages.length - 1].role !== "user") return json({ error: "Send a message first." }, 400);
  return json(await supportReply(messages));
}
