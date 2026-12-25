#!/usr/bin/env node
// Summarises visits and leads. Run on the server: npm run visits [2027-01]
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
const month = process.argv[2] ?? new Date().toISOString().slice(0, 7);
const file = join(process.env.DATA_DIR ?? "data", `events-${month}.jsonl`);
if (!existsSync(file)) { console.log(`Nothing counted for ${month}.`); process.exit(); }
const rows = readFileSync(file, "utf8").trim().split("\n").map((l) => JSON.parse(l));
const top = (title, list) => {
  const n = {};
  for (const k of list) if (k) n[k] = (n[k] ?? 0) + 1;
  const sorted = Object.entries(n).sort((a, b) => b[1] - a[1]).slice(0, 12);
  if (sorted.length) console.log(`\n${title}\n${sorted.map(([k, v]) => `${String(v).padStart(6)}  ${k}`).join("\n")}`);
};
const of = (name) => rows.filter((r) => r.name === name);
console.log(`${month}: ${of("page").length} page views, ${of("whatsapp").length} WhatsApp presses, ${of("brief").length} briefs sent`);
top("Most read pages", of("page").map((r) => r.page));
top("Where visitors came from", of("page").map((r) => r.from));
top("Pages that led to WhatsApp", of("whatsapp").map((r) => r.page));
top("What briefs were about", of("brief").map((r) => r.detail));
top("Client sites visited", of("client-site").map((r) => r.detail));
top("Languages chosen", of("language").map((r) => r.detail));
top("Themes chosen", of("theme").map((r) => r.detail));
