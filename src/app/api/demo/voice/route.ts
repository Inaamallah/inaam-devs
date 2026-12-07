import { guardDemo, json } from "@/lib/api";
import { supportReply, type Turn } from "@/lib/demos";
import { hasGroqKey, LlmUnavailable, transcribe } from "@/lib/groq";

const MAX_AUDIO = 2_000_000; // ~1 minute of compressed speech

export async function POST(req: Request) {
  const limited = guardDemo(req, "voice", 10);
  if (limited) return limited;
  if (!hasGroqKey()) return json({ error: "Voice needs the live AI engine, which isn't configured on this deployment. Type your question instead." }, 503);

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return json({ error: "Couldn't read the recording." }, 400);
  }
  const audio = form.get("audio");
  if (!(audio instanceof Blob) || audio.size < 1000) return json({ error: "That recording was too short. Hold the button a little longer." }, 400);
  if (audio.size > MAX_AUDIO) return json({ error: "Please keep it under a minute." }, 413);

  let history: Turn[] = [];
  try {
    history = JSON.parse(String(form.get("history") ?? "[]")) as Turn[];
  } catch {
    history = [];
  }

  try {
    const ext = audio.type.includes("mp4") ? "mp4" : audio.type.includes("ogg") ? "ogg" : audio.type.includes("wav") ? "wav" : audio.type.includes("mpeg") ? "mp3" : "webm";
    const transcript = await transcribe(audio, `speech.${ext}`);
    if (!transcript) return json({ error: "I couldn't hear anything. Try again closer to the mic." }, 422);
    const turns = [...history.slice(-6), { role: "user" as const, content: transcript.slice(0, 500) }];
    const result = await supportReply(turns);
    return json({ transcript, ...result });
  } catch (e) {
    if (e instanceof LlmUnavailable) return json({ error: "The speech service is busy right now. Type your question instead." }, 503);
    console.error("voice", e);
    return json({ error: "Something went wrong processing the audio." }, 500);
  }
}
