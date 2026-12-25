import { EVENTS } from "@/lib/events";
import { append, pruneCounts, tooMany } from "@/lib/store";

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/[^\w\s./:,&()’'–-]/g, "").slice(0, max) : "");

/** Counts what visitors do. No cookie, no address, no device details. */
export async function POST(request: Request) {
  const done = new Response(null, { status: 204 });
  if (tooMany(request, "event", 120, 10)) return done;
  if (/bot|crawl|spider|preview|headless|lighthouse/i.test(request.headers.get("user-agent") ?? "bot")) return done;
  try {
    const raw = await request.text();
    if (raw.length > 1000) return done;
    const { name, page, detail, from } = JSON.parse(raw);
    if (!EVENTS.includes(name)) return done;
    const now = new Date().toISOString();
    await append(`events-${now.slice(0, 7)}.jsonl`, { at: now.slice(0, 13), name, page: clean(page, 120), detail: clean(detail, 120), from: clean(from, 80) });
    await pruneCounts(now.slice(0, 7));
  } catch { /* counting must never get in a visitor's way */ }
  return done;
}
