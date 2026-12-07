import { guardDemo, json, readJson } from "@/lib/api";
import { knowledgeAnswer } from "@/lib/demos";

export async function POST(req: Request) {
  const limited = guardDemo(req, "knowledge");
  if (limited) return limited;
  const body = await readJson<{ question?: string }>(req);
  const question = String(body?.question ?? "").trim().slice(0, 400);
  if (question.length < 3) return json({ error: "Ask a question about the handbook." }, 400);
  return json(await knowledgeAnswer(question));
}
