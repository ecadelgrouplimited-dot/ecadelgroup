"use client";

import { useState } from "react";
import { Cable, Unplug } from "lucide-react";
import Icon from "@/components/site/Icon";
import { track } from "@/lib/events";
import { places, setups, type CutState, type SetupId } from "@/lib/the-house";
import Chips from "./Chips";
import { DemoOnWhatsApp } from "./Visitor";

const words: Record<CutState, string> = { on: "Working", part: "Partly", wait: "Waiting" };

function Place({ place, cut, setup }: { place: (typeof places)[number]; cut: boolean; setup: SetupId }) {
  const now = cut ? place.cut[setup] : { state: "on" as CutState, text: place.normal };
  const lit = now.state === "on";
  return (
    <li className={`rounded-[14px] border p-5 transition-colors duration-500 ${lit ? "border-emerald-deep/60 bg-emerald-deep/[0.09]" : "border-white/20 bg-obsidian/60"}`}>
      <div className="flex items-center justify-between gap-3">
        <span className="flex items-center gap-3 font-display text-lg font-semibold text-softwhite"><Icon name={place.icon} size={20} className={lit ? "text-emerald-glow" : "text-platinum"} />{place.name}</span>
        <span className={`flex items-center gap-2 text-sm ${lit ? "text-emerald-glow" : "text-platinum"}`}>
          <span aria-hidden="true" className={`h-2.5 w-2.5 rounded-full border border-current ${lit ? "bg-current" : ""}`} />{words[now.state]}
        </span>
      </div>
      <p className="mt-2.5 leading-relaxed text-platinum">{now.text}</p>
    </li>
  );
}

/** The question every owner should ask, answered by the visitor's own hand. */
export default function CablePull() {
  const [cut, setCut] = useState(false);
  const [setup, setSetup] = useState<SetupId>("server");
  const chosen = setups.find((s) => s.id === setup)!;
  const inside = places.filter((p) => p.inside), outside = places.filter((p) => !p.inside);
  const pull = () => { if (!cut) track("scene", "house-cable"); setCut(!cut); };

  return (
    <div>
      <div className="grid items-stretch lg:grid-cols-[1.7fr_190px_1fr]">
        <section aria-label="Your building" className={`rounded-[22px] border-2 p-5 transition-[border-color,box-shadow] duration-700 sm:p-7 ${cut ? "border-emerald-deep shadow-glow" : "border-white/25"}`}>
          <h3 className="mb-5 font-display text-xl font-semibold text-softwhite">Your building</h3>
          <ul className="grid gap-3 sm:grid-cols-2">{inside.map((p) => <Place key={p.name} place={p} cut={cut} setup={setup} />)}</ul>
        </section>

        <div className="relative flex min-h-[190px] flex-col items-center justify-center lg:min-h-0">
          <span aria-hidden="true" className={`absolute left-1/2 top-0 h-full w-1 -translate-x-1/2 lg:left-0 lg:top-1/2 lg:h-1 lg:w-full lg:-translate-y-1/2 lg:translate-x-0 ${cut ? "cable-cut" : "bg-emerald-deep"}`} />
          <button type="button" aria-pressed={cut} onClick={pull} className="btn btn-main relative z-10 min-h-[60px] rounded-full !px-5">
            {cut ? <Cable size={20} aria-hidden="true" /> : <Unplug size={20} aria-hidden="true" />}
            <span>{cut ? "Plug it back in" : "Pull the cable"}</span>
          </button>
        </div>

        <section aria-label="Outside" className="rounded-[22px] border-2 border-dashed border-white/25 p-5 sm:p-7">
          <h3 className="mb-5 font-display text-xl font-semibold text-softwhite">Out in the world</h3>
          <ul className="grid gap-3">{outside.map((p) => <Place key={p.name} place={p} cut={cut} setup={setup} />)}</ul>
        </section>
      </div>

      <div className="mt-9 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
        <p role="status" className="max-w-[52ch] font-display text-xl font-semibold leading-snug text-softwhite">
          {cut ? "The internet is gone. When the line is back, everything catches up by itself, once." : "The internet is on. Now pull the cable."}
        </p>
        <DemoOnWhatsApp label="Do this in front of me" showMe="what happens when you pull the internet cable" className="btn btn-line" />
      </div>

      <div className="mt-12 border-t border-white/20 pt-9">
        <Chips name="setup" legend="Two ways to set it up" options={setups.map((s) => ({ value: s.id, label: s.name }))} chosen={[setup]} onChange={([s]) => setSetup(s as SetupId)} />
        <p className="mt-4 max-w-[70ch] leading-relaxed text-platinum">{chosen.text}</p>
      </div>
    </div>
  );
}
