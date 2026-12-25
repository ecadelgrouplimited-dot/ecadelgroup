#!/usr/bin/env node
// Lists messages from the contact form. Run on the server: npm run enquiries [how many]
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
const dir = process.env.DATA_DIR ?? "data";
const read = (f) => (existsSync(join(dir, f)) ? readFileSync(join(dir, f), "utf8").trim().split("\n").filter(Boolean).map((l) => JSON.parse(l)) : []);
const sent = new Map(read("enquiries-sent.jsonl").map((s) => [s.id, s.sent]));
const all = read("enquiries.jsonl");
if (!all.length) console.log("No messages yet.");
for (const e of all.slice(-(Number(process.argv[2]) || 20))) {
  const state = e.suspect ? "looks like spam, not emailed" : sent.get(e.id) ? `emailed by ${sent.get(e.id)}` : "NOT EMAILED: answer this one from here";
  console.log(`\n${e.at.slice(0, 16).replace("T", " ")} UTC   ${state}\n${e.name}, ${e.org || "no organisation"} <${e.email}>   ${e.type}\n${e.message}`);
}
