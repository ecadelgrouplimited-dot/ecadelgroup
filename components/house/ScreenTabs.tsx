"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import { FramedPicture } from "@/components/case-study/Viewer";
import type { ScreenStep } from "@/lib/the-house";

/** Steps or jobs on one side, the real screen on the other. Standard tabs: arrows move, Home and End jump. */
export default function ScreenTabs({ steps, label, numbered = false }: { steps: ScreenStep[]; label: string; numbered?: boolean }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();
  const last = steps.length - 1;
  const go = (i: number, focus = false) => { setActive(i); if (focus) tabs.current[i]?.focus(); };
  const onKeyDown = (e: KeyboardEvent) => {
    const to = { ArrowDown: active === last ? 0 : active + 1, ArrowRight: active === last ? 0 : active + 1, ArrowUp: active === 0 ? last : active - 1, ArrowLeft: active === 0 ? last : active - 1, Home: 0, End: last }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    go(to, true);
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[340px_1fr] lg:gap-14">
      <div role="tablist" aria-label={label} aria-orientation="vertical" onKeyDown={onKeyDown} className="relative self-start">
        {numbered && <span aria-hidden="true" className="absolute bottom-8 left-[17px] top-8 w-0.5 bg-emerald-deep/40" />}
        {steps.map((s, i) => (
          <button key={s.title} ref={(el) => { tabs.current[i] = el; }} type="button" role="tab" id={`${id}-t${i}`} aria-controls={`${id}-p${i}`}
            aria-selected={i === active} tabIndex={i === active ? 0 : -1} onClick={() => go(i)}
            className={`group relative flex min-h-[54px] w-full items-center gap-4 text-left font-display text-lg text-platinum transition-colors hover:text-softwhite aria-selected:font-semibold aria-selected:text-softwhite ${numbered ? "" : "border-l-2 border-white/20 pl-5 aria-selected:border-emerald-deep"}`}>
            {/* Numbers stand in the doors of The House. */}
            {numbered && <span aria-hidden="true" className="relative flex h-10 w-9 shrink-0 items-center justify-center rounded-t-full border border-emerald-deep bg-obsidian text-sm font-semibold text-emerald-glow transition-colors group-aria-selected:bg-emerald-deep group-aria-selected:text-obsidian">{i + 1}</span>}
            <span>{s.title}</span>
          </button>
        ))}
      </div>
      {/* Every panel is in the page, so search engines and find-in-page can read it. */}
      {steps.map((s, i) => (
        <div key={s.title} role="tabpanel" id={`${id}-p${i}`} aria-labelledby={`${id}-t${i}`} tabIndex={0} hidden={i !== active} className="min-w-0 lg:min-h-[640px]">
          <p className="mb-7 max-w-[60ch] text-lg leading-relaxed text-platinum">{s.text}</p>
          <div className={s.picture.kind === "screen" && s.picture.width < 1000 ? "max-w-[430px]" : ""}>
            <FramedPicture picture={s.picture} sizes="(min-width: 1280px) 830px, (min-width: 1024px) 60vw, 100vw" />
          </div>
          {numbered && i < last && <button type="button" onClick={() => go(i + 1, true)} className="link mt-5 min-h-[44px]">Next: {steps[i + 1].title}</button>}
        </div>
      ))}
    </div>
  );
}
