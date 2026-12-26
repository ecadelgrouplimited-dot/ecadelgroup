#!/usr/bin/env node
/**
 * Site audit — launches its own headless Chrome and drives it over the
 * DevTools Protocol. Two modes:
 *
 *   node scripts/site-audit.mjs [url]                  responsive sweep of the PAGES below
 *   node scripts/site-audit.mjs [url] --reduced-motion accessibility checks
 *
 * Why this exists: this site animates a lot, and animated content can quietly
 * break the "no horizontal scrolling" rule (a card waiting off-screen at an
 * x-offset makes the document wider than the viewport). That is invisible in a
 * code review and easy to reintroduce, so it gets measured instead of assumed.
 *
 * Requires: node >= 20 and a Chrome/Chromium binary on PATH (or set
 * CHROME_PATH). The dev server must already be running.
 */

import { spawn } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const ARGS = process.argv.slice(2);
const REDUCED_MOTION = ARGS.includes("--reduced-motion");
const URL_ = ARGS.find((a) => !a.startsWith("--")) || "http://localhost:3100/";
const PORT = Number(process.env.CHROME_PORT ?? 9333);
const PAGES = ["/", "/work", "/work/reberon-hotel", "/work/fleets-hq", "/services", "/services/hotel-management-system", "/services/government-and-civic",
  "/platforms", "/platforms/akili-os", "/about", "/labs", "/contact", "/legal", "/sectors/hotels", "/sw", "/platforms/the-house-hms", "/work/neptune-guards", "/work/256-logistics"];
const TABS = 4; // pages measured at the same time
const WIDTHS = [360, 390, 768, 834, 1024, 1180, 1280, 1440, 1920];

const CHROME =
  process.env.CHROME_PATH ||
  ["google-chrome", "google-chrome-stable", "chromium", "chromium-browser"].join("|");

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// ── Measurements run inside the page ────────────────────────────────────────
const RESPONSIVE = `(() => {
  const vw = window.innerWidth, de = document.documentElement;
  const isClipped = (el) => {
    let p = el.parentElement;
    while (p && p !== document.body) {
      if (getComputedStyle(p).overflowX !== "visible") return true;
      p = p.parentElement;
    }
    return false;
  };
  const out = { vw, hOverflow: de.scrollWidth - vw, offenders: [], nav: null };

  if (out.hOverflow > 1) {
    document.querySelectorAll("body *").forEach((el) => {
      if (isClipped(el)) return;                       // marquee innards always overhang
      const r = el.getBoundingClientRect();
      if (r.width > 0 && r.right - vw > 1) {
        const sec = el.closest("section[id]");
        const grid = el.closest('div[class*="grid"]');
        out.offenders.push({
          section: sec ? sec.id : "(none)",
          row: grid && grid.querySelector("h3") ? grid.querySelector("h3").textContent.trim().slice(0, 40) : "?",
          tag: el.tagName, cls: String(el.className || "").slice(0, 60),
          over: Math.round(r.right - vw),
        });
      }
    });
    out.offenders.sort((a, b) => b.over - a.over);
    out.offenders = out.offenders.slice(0, 5);
  }

  const row = document.querySelector("header > div.wrap");
  if (row) {
    const seen = (e) => e.getBoundingClientRect().width > 0;
    const kids = Array.from(row.children).filter(seen).map((k) => k.getBoundingClientRect());
    const burger = row.querySelector("[aria-controls=mobile-menu]");
    out.nav = {
      overflowsRow: row.scrollWidth - Math.round(row.getBoundingClientRect().width) > 1,
      links: Array.from(row.querySelectorAll("nav a")).filter(seen).length,
      slack: kids.slice(1).map((r, i) => Math.round(r.left - kids[i].right)),
      burger: !!burger && seen(burger),
    };
  }
  // Preconditions: if the stylesheet failed to load (e.g. the dev server is
  // serving a stale build whose chunk hashes no longer exist), every layout
  // measurement below is meaningless and can even LOOK like a pass. Fail loudly
  // instead of reporting a false result.
  out.styled = getComputedStyle(document.body).backgroundColor !== "rgba(0, 0, 0, 0)";
  out.stylesheets = Array.from(document.styleSheets).length;
  out.chunksOk = !Array.from(document.querySelectorAll("link[rel=stylesheet]"))
    .some((l) => l.sheet === null); // a null .sheet means the CSS 404'd

  out.h1 = document.querySelectorAll("h1").length;
  out.main = document.querySelectorAll("main").length;

  // every field on the enquiry form must resolve to a real <label>
  const ids = !location.pathname.startsWith("/contact") ? [] : ["contact-name", "contact-org", "contact-email", "contact-type", "contact-message"];
  out.unlabelledFields = ids.filter((id) => {
    const el = document.getElementById(id);
    return !el || el.labels === null || el.labels.length === 0;
  });

  // images must carry alt text
  out.imagesMissingAlt = Array.from(document.querySelectorAll("img"))
    .filter((i) => !i.hasAttribute("alt")).length;
  return out;
})()`;

const REDUCED = `(async () => {
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const t = (el) => el ? getComputedStyle(el).transform : null;
  // Anything still moving on its own shows up as a transform that changes.
  // Keyed by element, because the cookie banner is added while this runs.
  const read = () => new Map(Array.from(document.querySelectorAll("body *")).map((el) => [el, t(el)]));
  await wait(1200);
  const before = read();
  await wait(900);
  const after = read();

  // Precondition: an unstyled page (stale server build) would trivially "pass".
  const styled = getComputedStyle(document.body).backgroundColor !== "rgba(0, 0, 0, 0)";

  return {
    styled,
    mediaMatches: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    bodyCursor: getComputedStyle(document.body).cursor,
    moving: [...before].filter(([el, v]) => after.has(el) && after.get(el) !== v).length,
  };
})()`;

// ── CDP plumbing ────────────────────────────────────────────────────────────
class Chrome {
  constructor() {
    this.profile = mkdtempSync(join(tmpdir(), "site-audit-"));
  }
  async start() {
    const candidates = CHROME.split("|");
    for (const bin of candidates) {
      this.proc = spawn(bin, [
        "--headless=new", "--disable-gpu", "--no-sandbox",
        `--remote-debugging-port=${PORT}`, `--user-data-dir=${this.profile}`,
        "about:blank",
      ], { stdio: ["ignore", "ignore", "ignore"] });
      for (let i = 0; i < 50; i++) {
        try {
          const r = await fetch(`http://127.0.0.1:${PORT}/json/version`);
          if (r.ok) { this.version = await r.json(); return; }
        } catch { /* not up yet */ }
        await sleep(200);
      }
      this.proc.kill();
    }
    throw new Error(`Could not start a Chrome binary (tried: ${candidates.join(", ")}). Set CHROME_PATH.`);
  }
  async connect() {
    const ws = new WebSocket(this.version.webSocketDebuggerUrl);
    await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
    let id = 0;
    this.pending = new Map();
    this.events = [];
    ws.onmessage = (e) => {
      const m = JSON.parse(e.data);
      if (m.id && this.pending.has(m.id)) { this.pending.get(m.id)(m); this.pending.delete(m.id); }
      else if (m.method) this.events.push(m);
    };
    this.ws = ws;
  }
  async tab() {
    const { result: { targetId } } = await this.send("Target.createTarget", { url: "about:blank" });
    const { result: { sessionId } } = await this.send("Target.attachToTarget", { targetId, flatten: true });
    await this.send("Page.enable", {}, sessionId);
    await this.send("Runtime.enable", {}, sessionId);
    return sessionId;
  }
  send(method, params = {}, sessionId) {
    return new Promise((res) => {
      const id = (this._i = (this._i || 0) + 1);
      this.pending.set(id, res);
      this.ws.send(JSON.stringify({ id, method, params, sessionId }));
    });
  }
  async open(session, url, width, mobile, reducedMotion) {
    if (width) await this.send("Emulation.setDeviceMetricsOverride", { width, height: 900, deviceScaleFactor: 1, mobile }, session);
    if (reducedMotion !== undefined) {
      await this.send("Emulation.setEmulatedMedia", {
        features: [{ name: "prefers-reduced-motion", value: reducedMotion ? "reduce" : "no-preference" }],
      }, session);
    }
    this.events = this.events.filter((e) => e.sessionId !== session);
    await this.send("Page.navigate", { url }, session);
    for (let i = 0; i < 80; i++) {
      if (this.events.some((e) => e.sessionId === session && e.method === "Page.loadEventFired")) break;
      await sleep(100);
    }
    await sleep(1600);
  }
  async evaluate(session, expression) {
    const reply = await this.send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true }, session);
    if (reply.result?.exceptionDetails) throw new Error(reply.result.exceptionDetails.text || "evaluate threw");
    return reply.result?.result?.value;
  }
  async close() {
    this.ws?.close();
    this.proc?.kill();
    try { rmSync(this.profile, { recursive: true, force: true }); } catch { /* best effort */ }
  }
}

// ── Main ────────────────────────────────────────────────────────────────────
const chrome = new Chrome();
await chrome.start();
await chrome.connect();

let failures = 0;
const fail = (m) => { failures++; console.log("  FAIL " + m); };

const queue = (REDUCED_MOTION ? PAGES.map((page) => ({ page, width: 1280 })) : PAGES.flatMap((page) => WIDTHS.map((width) => ({ page, width }))));
const total = queue.length;
console.log(`${REDUCED_MOTION ? "Reduced-motion" : "Responsive"} audit — ${URL_} — ${total} checks\n`);

await Promise.all(Array.from({ length: TABS }, async () => {
  const session = await chrome.tab();
  while (queue.length) {
    const { page, width } = queue.shift();
    const at = `${page} at ${width}px`;
    await chrome.open(session, new URL(page, URL_).href, width, width < 768, REDUCED_MOTION);
    const r = await chrome.evaluate(session, REDUCED_MOTION ? REDUCED : RESPONSIVE);
    if (!r.styled || r.chunksOk === false) { fail(`${at}: page is NOT styled. Restart the server after a build.`); continue; }
    if (REDUCED_MOTION) {
      if (!r.mediaMatches) fail(`${at}: browser does not report reduced motion`);
      if (r.bodyCursor !== "auto") fail(`${at}: native cursor not restored (${r.bodyCursor})`);
      if (r.moving) fail(`${at}: ${r.moving} element(s) still moving`);
      continue;
    }
    if (r.hOverflow > 1) {
      fail(`${at}: horizontal overflow of ${r.hOverflow}px`);
      for (const o of r.offenders) console.log(`         ${o.section} · ${o.row} · <${o.tag}> +${o.over}px  ${o.cls}`);
    }
    if (r.h1 !== 1) fail(`${at}: ${r.h1} h1 headings, expected 1`);
    if (r.main !== 1) fail(`${at}: ${r.main} main landmarks, expected 1`);
    if (r.unlabelledFields.length) fail(`${at}: unlabelled fields ${r.unlabelledFields.join(", ")}`);
    if (r.imagesMissingAlt) fail(`${at}: ${r.imagesMissingAlt} image(s) without alt`);
    if (page === "/legal" || page === "/sw") continue; // these have their own header
    if (!r.nav) { fail(`${at}: site header missing`); continue; }
    if (r.nav.overflowsRow) fail(`${at}: header row overflows`);
    if (r.nav.slack.some((g) => g < 16)) fail(`${at}: header slack below 16px ${JSON.stringify(r.nav.slack)}`);
    if (width >= 1024 ? r.nav.links < 6 || r.nav.burger : !r.nav.burger) fail(`${at}: wrong menu (links ${r.nav.links}, button ${r.nav.burger})`);
  }
}));

await chrome.close();
console.log(`\n${failures === 0 ? "PASS" : `FAIL (${failures})`}`);
process.exit(failures === 0 ? 0 : 1);
