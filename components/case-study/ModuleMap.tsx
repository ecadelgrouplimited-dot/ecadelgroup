"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import type { ModuleGroup } from "@/lib/projects/types";
import Icon from "@/components/site/Icon";

/** An explorable map of a large system. Standard tabs: arrows move, Home and End jump. */
export default function ModuleMap({ groups, label }: { groups: ModuleGroup[]; label: string }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();

  const onKeyDown = (e: KeyboardEvent) => {
    const last = groups.length - 1;
    const to = {
      ArrowRight: active === last ? 0 : active + 1, ArrowDown: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1, ArrowUp: active === 0 ? last : active - 1,
      Home: 0, End: last,
    }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    setActive(to);
    tabs.current[to]?.focus();
  };

  return (
    <div className="grid overflow-hidden rounded-[18px] border border-white/15 bg-obsidian lg:grid-cols-[300px_1fr]">
      <div role="tablist" aria-label={label} onKeyDown={onKeyDown} className="grid grid-cols-1 border-b border-white/15 sm:grid-cols-2 lg:grid-cols-1 lg:border-b-0 lg:border-r">
        {groups.map((g, i) => (
          <button key={g.name} ref={(el) => { tabs.current[i] = el; }} type="button" role="tab"
            id={`${id}-tab-${i}`} aria-selected={i === active} aria-controls={`${id}-panel-${i}`} tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className="flex min-h-[56px] items-center gap-3.5 px-5 text-left font-display text-base text-platinum transition-colors hover:text-softwhite aria-selected:bg-emerald-deep aria-selected:font-semibold aria-selected:text-obsidian">
            <Icon name={g.icon} size={19} />
            <span className="flex-1">{g.name}</span>
            <span className="text-sm tabular-nums" aria-label={`${g.tools.length} tools`}>{g.tools.length}</span>
          </button>
        ))}
      </div>
      {/* All panels are in the page so that search engines and find-in-page can read them. */}
      {groups.map((g, i) => (
        <div key={g.name} role="tabpanel" id={`${id}-panel-${i}`} aria-labelledby={`${id}-tab-${i}`} tabIndex={0} hidden={i !== active} className="p-6 sm:p-10 lg:min-h-[420px]">
          <h3 className="font-display text-2xl font-semibold text-softwhite">{g.name}</h3>
          <p className="mt-2 max-w-[52ch] leading-relaxed text-platinum/90">{g.summary}</p>
          <ul className="mt-8 grid grid-cols-2 gap-x-8 md:grid-cols-3">
            {g.tools.map((t) => <li key={t} className="border-t border-white/15 py-3.5 text-softwhite">{t}</li>)}
          </ul>
        </div>
      ))}
    </div>
  );
}
