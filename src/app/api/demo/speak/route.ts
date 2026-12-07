import { guardDemo, json, readJson } from "@/lib/api";
import { speak } from "@/lib/groq";

/** Returns WAV audio when server TTS is enabled, otherwise 204 so the browser's own voice is used. */
export async function POST(req: Request) {
  const limited = guardDemo(req, "speak", 15);
  if (limited) return limited;
  const body = await readJson<{ text?: string }>(req);
  const text = String(body?.text ?? "").trim();
  if (!text) return json({ error: "Nothing to say." }, 400);
  const audio = await speak(text);
  if (!audio) return new Response(null, { status: 204 });
  return new Response(audio, { headers: { "Content-Type": "audio/wav", "Cache-Control": "no-store" } });
}
