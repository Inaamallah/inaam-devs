import "server-only";

/**
 * Server-only Groq client. The key never reaches the browser.
 * Models are tried in order: when one is rate-limited or fails, the next one answers.
 * The same pattern (a fallback chain) is used in BU InfoBot.
 */

const BASE = "https://api.groq.com/openai/v1";

export const CHAT_MODELS = (process.env.GROQ_MODELS ?? "openai/gpt-oss-120b,qwen/qwen3.8-27b,openai/gpt-oss-20b")
  .split(",")
  .map((m) => m.trim())
  .filter(Boolean);

export type Msg = { role: "system" | "user" | "assistant"; content: string };

export class LlmUnavailable extends Error {}

export function hasGroqKey() {
  return Boolean(process.env.GROQ_API_KEY);
}

export async function chat(
  messages: Msg[],
  opts: { json?: boolean; maxTokens?: number; temperature?: number } = {},
): Promise<{ text: string; model: string; ms: number }> {
  const key = process.env.GROQ_API_KEY;
  if (!key) throw new LlmUnavailable("no key");

  let lastError = "";
  for (const model of CHAT_MODELS) {
    const started = Date.now();
    try {
      const body: Record<string, unknown> = {
        model,
        messages,
        temperature: opts.temperature ?? 0.3,
        max_completion_tokens: opts.maxTokens ?? 500,
      };
      if (opts.json) body.response_format = { type: "json_object" };
      if (model.startsWith("openai/gpt-oss")) body.reasoning_effort = "low";
      if (model.startsWith("qwen/")) body.reasoning_effort = "none";

      const res = await fetch(`${BASE}/chat/completions`, {
        method: "POST",
        headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(20_000),
      });
      if (!res.ok) {
        lastError = `${model}: HTTP ${res.status}`;
        continue;
      }
      const data = (await res.json()) as { choices?: { message?: { content?: string } }[] };
      const text = data.choices?.[0]?.message?.content?.trim() ?? "";
      if (!text) {
        lastError = `${model}: empty`;
        continue;
      }
      return { text: stripThinking(text), model, ms: Date.now() - started };
    } catch (e) {
      lastError = `${model}: ${(e as Error).message}`;
    }
  }
  throw new LlmUnavailable(lastError);
}

function stripThinking(text: string) {
  return text.replace(/<think>[\s\S]*?<\/think>/g, "").trim();
}

export async function transcribe(audio: Blob, filename: string): Promise<string> {
  const key = process.env.GROQ_API_KEY;
  if (!key) throw new LlmUnavailable("no key");
  const form = new FormData();
  form.append("file", audio, filename);
  form.append("model", "whisper-large-v3-turbo");
  form.append("language", "en");
  form.append("response_format", "json");
  const res = await fetch(`${BASE}/audio/transcriptions`, {
    method: "POST",
    headers: { Authorization: `Bearer ${key}` },
    body: form,
    signal: AbortSignal.timeout(20_000),
  });
  if (!res.ok) throw new LlmUnavailable(`whisper: HTTP ${res.status}`);
  const data = (await res.json()) as { text?: string };
  return (data.text ?? "").trim();
}

/** Text-to-speech with Orpheus. Returns null when unavailable (e.g. terms not accepted), so the browser voice is used. */
export async function speak(text: string): Promise<ArrayBuffer | null> {
  const key = process.env.GROQ_API_KEY;
  if (!key || process.env.GROQ_TTS_ENABLED !== "true") return null;
  try {
    const res = await fetch(`${BASE}/audio/speech`, {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: process.env.GROQ_TTS_MODEL ?? "canopylabs/orpheus-v1-english",
        voice: process.env.GROQ_TTS_VOICE ?? "troy",
        input: text.slice(0, 600),
        response_format: "wav",
      }),
      signal: AbortSignal.timeout(20_000),
    });
    if (!res.ok) return null;
    return await res.arrayBuffer();
  } catch {
    return null;
  }
}
