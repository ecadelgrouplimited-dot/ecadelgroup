"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { Pause, Play } from "lucide-react";
import { track } from "@/lib/events";
import { realities } from "@/lib/realities";

const HOLD = 8000; // long enough to read the headline and the line under it

/**
 * The opening scene. It moves through the realities by itself and stops for good as soon as
 * the visitor chooses one. The page takes its colours from data-reality: see globals.css.
 */
export default function RealityStage({ scene, children }: { scene: ReactNode; children: ReactNode }) {
  const [index, setIndex] = useState(0);
  const [lit, setLit] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [chosen, setChosen] = useState(false);
  const stage = useRef<HTMLElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const now = realities[index];
  const power = now.id !== "power" ? "back" : lit ? "on" : "off";

  useEffect(() => {
    // With reduced motion nothing moves until the visitor asks for it.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setLit(false); return; }
    setPlaying(true);
    const t = setTimeout(() => setLit(false), 2200);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!playing) return;
    let visible = true;
    const watch = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0.35 });
    if (stage.current) watch.observe(stage.current);
    // It waits while the scene is out of view, or while someone is using the controls.
    const t = setInterval(() => {
      if (!visible || document.hidden || stage.current?.querySelector("[data-controls]:hover, [data-controls]:focus-within")) return;
      setLit(false);
      setIndex((i) => (i + 1) % realities.length);
    }, HOLD);
    return () => { clearInterval(t); watch.disconnect(); };
  }, [playing]);

  // Keep the current tab in view on a phone, without moving the page itself.
  useEffect(() => {
    const tab = tabs.current[index], bar = tab?.parentElement;
    if (tab && bar) bar.scrollTo({ left: tab.offsetLeft - bar.offsetLeft - 24, behavior: "smooth" });
  }, [index]);

  const choose = useCallback((i: number) => {
    setPlaying(false); setChosen(true); setLit(false); setIndex(i);
    track("scene", realities[i].tab);
  }, []);

  const onKey = (e: KeyboardEvent) => {
    const last = realities.length - 1;
    const to = e.key === "ArrowRight" ? (index === last ? 0 : index + 1) : e.key === "ArrowLeft" ? (index === 0 ? last : index - 1) : e.key === "Home" ? 0 : e.key === "End" ? last : -1;
    if (to < 0) return;
    e.preventDefault();
    choose(to);
    tabs.current[to]?.focus();
  };

  return (
    <section ref={stage} aria-label="How our systems meet African realities" data-power={power} data-reality={now.id} className="night stage relative isolate overflow-hidden">
      <div className="relative flex min-h-[690px] flex-col sm:min-h-[min(860px,max(640px,calc(100svh-130px)))]">
        <div className="absolute inset-0 -z-10">{scene}</div>
        <div className="wrap flex-1 pb-[215px] pt-9 sm:pb-[300px] sm:pt-16 lg:pt-20">
          {/* The page's one h1 stays the same for search engines and screen readers. */}
          <h1 className="sr-only">Software and systems built for African realities</h1>
          <div id="reality-panel" role="tabpanel" aria-labelledby={`reality-${now.id}`} aria-live={chosen ? "polite" : "off"} className="grid">
            {realities.map((r, i) => (
              <div key={r.id} aria-hidden={i !== index} className={`stage-words col-start-1 row-start-1 ${i === index ? "is-now" : ""}`}>
                <p className="h-page max-w-[18ch] lg:!text-[4.25rem]">{r.headline}</p>
                <p className="lead mt-6 !max-w-[48ch] !text-softwhite">{r.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-8">{children}</div>
        </div>
      </div>
      <div data-controls className="relative border-t border-white/15 bg-obsidian">
        <div className="wrap flex items-stretch gap-2 lg:!pr-44 min-[1700px]:!pr-6">
          <button type="button" onClick={() => { setPlaying(!playing); setChosen(false); }} aria-label={playing ? "Pause the scene" : "Play the scene"} className="flex w-11 shrink-0 items-center justify-center text-softwhite hover:text-emerald-glow">
            {playing ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
          </button>
          <div role="tablist" aria-label="African realities" onKeyDown={onKey} className="reality-tabs flex min-w-0 flex-1 overflow-x-auto pr-16 lg:pr-0">
            {realities.map((r, i) => (
              <button
                key={r.id} id={`reality-${r.id}`} ref={(el) => { tabs.current[i] = el; }} type="button" role="tab"
                aria-selected={i === index} aria-controls="reality-panel" tabIndex={i === index ? 0 : -1} onClick={() => choose(i)}
                className="relative min-h-[56px] shrink-0 whitespace-nowrap px-4 text-[15px] font-medium text-platinum hover:text-softwhite aria-selected:text-emerald-glow lg:flex-1"
              >
                {r.tab}
                <span aria-hidden="true" className={`reality-bar ${i === index ? (playing ? "is-running" : "is-full") : ""}`} />
              </button>
            ))}
          </div>
        </div>
        <ul aria-label="What keeps working" className="wrap grid gap-x-8 border-t border-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {now.places.map((p) => (
            <li key={p.name} className="border-b border-white/10 py-5 sm:py-7 lg:border-b-0">
              <span className="flex items-center gap-2.5 font-display text-lg font-semibold text-softwhite"><span aria-hidden="true" className="h-2.5 w-2.5 bg-emerald-glow" />{p.name}</span>
              <span className="mt-1.5 block min-h-[3.4rem] leading-relaxed text-platinum">{p.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
