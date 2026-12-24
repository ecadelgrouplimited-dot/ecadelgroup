"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";

const sizes = [
  { name: "One person", title: "A tool in one hand", text: "A field app, a booking page or an assistant that does one job well.", examples: ["A form that works in a village with no signal", "An assistant that reads your documents", "A shop on WhatsApp and the web"] },
  { name: "One business", title: "Everything the business runs on", text: "Sales, stock, staff, money and customers in one place.", examples: ["A hotel, clinic, school or factory system", "A till that works offline", "Accounts and payroll under local rules"] },
  { name: "Many branches", title: "Every site, in step", text: "Each branch works by itself. Head office sees the whole.", examples: ["Fleets and depots", "Cooperatives and savings groups", "Groups with companies in several countries"] },
  { name: "A country", title: "Services a nation relies on", text: "Built for the capital and for the last sub-county office.", examples: ["Registries, licences and permits", "Road and public safety", "National data, kept under national control"] },
  { name: "The continent", title: "Systems that cross borders", text: "Many currencies, languages and laws, on one foundation.", examples: ["Payments and trade between countries", "Shared intelligence for institutions", "Platforms other African builders can build on"] },
];

/** Africa at night. Choosing a size lights more of it, outward from Kampala. */
export default function Lights({ rings }: { rings: string[] }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();
  const last = sizes.length - 1;

  const onKeyDown = (e: KeyboardEvent) => {
    const to = { ArrowRight: active === last ? 0 : active + 1, ArrowDown: active === last ? 0 : active + 1, ArrowLeft: active === 0 ? last : active - 1, ArrowUp: active === 0 ? last : active - 1, Home: 0, End: last }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    setActive(to);
    tabs.current[to]?.focus();
  };

  return (
    <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
      <svg viewBox="-19 -38 71 74" aria-hidden="true" className="mx-auto w-full max-w-[560px] lg:order-2">
        <path d={rings.join("")} className="fill-softwhite/15" />
        {rings.map((d, i) => <path key={i} d={d} className="light-ring fill-emerald-glow" style={{ opacity: i <= active ? 1 : 0 }} />)}
      </svg>
      <div>
        <div role="tablist" aria-label="Size of system" onKeyDown={onKeyDown} className="flex flex-wrap gap-2">
          {sizes.map((s, i) => (
            <button key={s.name} ref={(el) => { tabs.current[i] = el; }} type="button" role="tab" id={`${id}-t${i}`} aria-controls={`${id}-p${i}`} aria-selected={i === active} tabIndex={i === active ? 0 : -1} onClick={() => setActive(i)}
              className="min-h-[48px] border border-white/25 px-4 font-display text-base text-softwhite transition-colors hover:border-emerald-glow aria-selected:border-emerald-deep aria-selected:bg-emerald-deep aria-selected:font-semibold aria-selected:text-obsidian">
              {s.name}
            </button>
          ))}
        </div>
        <div className="grid">
          {/* Stacked in one cell, so the page does not jump between sizes. */}
          {sizes.map((s, i) => (
            <div key={s.name} role="tabpanel" id={`${id}-p${i}`} aria-labelledby={`${id}-t${i}`} tabIndex={i === active ? 0 : -1} className={`col-start-1 row-start-1 pt-9 ${i === active ? "" : "invisible"}`}>
              <h3 className="font-display text-3xl font-bold tracking-tight text-softwhite sm:text-4xl">{s.title}</h3>
              <p className="lead mt-3">{s.text}</p>
              <ul className="mt-7 border-t border-white/20">{s.examples.map((x) => <li key={x} className="border-b border-white/20 py-3.5 text-lg text-softwhite">{x}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
