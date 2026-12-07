import "server-only";
import { clientIp, rateLimit } from "@/lib/rate-limit";

export function json(data: unknown, status = 200, headers: Record<string, string> = {}) {
  return Response.json(data, { status, headers: { "Cache-Control": "no-store", ...headers } });
}

/** Per-visitor limit for demo endpoints: generous for a real visitor, tight for scripts. */
export function guardDemo(req: Request, bucket: string, limit = 20, windowMs = 10 * 60_000) {
  const r = rateLimit(`${bucket}:${clientIp(req)}`, limit, windowMs);
  if (!r.ok) {
    return json(
      { error: `You've reached the demo limit for now. Try again in ${Math.ceil(r.retryAfter / 60)} min, or message me to see a full walkthrough.` },
      429,
      { "Retry-After": String(r.retryAfter) },
    );
  }
  return null;
}

export async function readJson<T>(req: Request, maxBytes = 20_000): Promise<T | null> {
  const len = Number(req.headers.get("content-length") ?? 0);
  if (len > maxBytes) return null;
  try {
    const text = await req.text();
    if (text.length > maxBytes) return null;
    return JSON.parse(text) as T;
  } catch {
    return null;
  }
}
