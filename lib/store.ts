import { appendFile, mkdir, readdir, rm } from "node:fs/promises";
import { join } from "node:path";

/** Private files on the server, outside /public and outside Git. */
const DIR = process.env.DATA_DIR ?? join(process.cwd(), "data");

/** Adds one line to a file. Only the site's own user can read it. */
export async function append(file: string, record: object) {
  await mkdir(DIR, { recursive: true, mode: 0o700 });
  await appendFile(join(DIR, file), `${JSON.stringify(record)}\n`, { mode: 0o600 });
}

const seen = new Map<string, { count: number; until: number }>();

/** True when one address has asked too often. Kept in memory only, never written down. */
export function tooMany(request: Request, bucket: string, limit: number, minutes: number) {
  const now = Date.now();
  if (seen.size > 5000) for (const [k, v] of seen) if (v.until < now) seen.delete(k);
  // nginx sets X-Real-IP. X-Forwarded-For can be written by the visitor.
  const key = `${bucket}:${request.headers.get("x-real-ip") ?? "local"}`;
  const entry = seen.get(key);
  if (!entry || entry.until < now) { seen.set(key, { count: 1, until: now + minutes * 60_000 }); return false; }
  entry.count += 1;
  return entry.count > limit;
}

let pruned = "";

/** Visit counts are kept for 13 months, as the privacy policy says. Checked once a month. */
export async function pruneCounts(month: string) {
  if (pruned === month) return;
  pruned = month;
  const [y, m] = month.split("-").map(Number);
  const oldest = new Date(Date.UTC(y, m - 1 - 13, 1)).toISOString().slice(0, 7);
  for (const f of await readdir(DIR)) {
    const found = /^events-(\d{4}-\d{2})\.jsonl$/.exec(f);
    if (found && found[1] < oldest) await rm(join(DIR, f));
  }
}
