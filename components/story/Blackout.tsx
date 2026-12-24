"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type Power = "on" | "off" | "back";

const places: { name: string; on: string; off: string; back: string }[] = [
  { name: "The clinic", on: "Seeing patients.", off: "Still seeing patients. Their records open without internet.", back: "Today’s visits have reached head office." },
  { name: "The shop", on: "Selling.", off: "Still selling. Each sale is saved on the phone.", back: "The sales have joined the books, each one once." },
  { name: "The hotel", on: "Checking guests in.", off: "Still checking in. The till and front desk carry on.", back: "The owner’s report is complete." },
  { name: "The depot", on: "Loading.", off: "Still loading. Delivery notes wait on the driver’s phone.", back: "The office can see every delivery." },
];

/** The opening scene. The power fails by itself once; after that the visitor holds the switch. */
export default function Blackout({ scene, children }: { scene: ReactNode; children: ReactNode }) {
  const [power, setPower] = useState<Power>("on");
  const [touched, setTouched] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    // With reduced motion nothing happens until the visitor asks for it.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    timer.current = setTimeout(() => setPower("off"), 2600);
    return () => clearTimeout(timer.current);
  }, []);

  const isOff = power === "off";
  const flip = () => {
    clearTimeout(timer.current);
    setTouched(true);
    setPower(isOff ? "back" : "off");
  };

  return (
    <section data-power={power} className="night stage relative isolate overflow-hidden">
      <div className="relative flex min-h-[720px] flex-col sm:min-h-[min(860px,calc(100svh-72px))]">
        <div className="absolute inset-0 -z-10">{scene}</div>
        <div className="wrap grid flex-1 gap-6 pb-[215px] pt-9 sm:pb-[300px] sm:pt-16 lg:grid-cols-[1fr_auto] lg:pt-20">
          <div>{children}</div>
          <div className="flex items-center gap-5 self-start lg:mt-3 lg:flex-col lg:items-end">
            <button type="button" role="switch" aria-checked={!isOff} aria-describedby="power-help" onClick={flip} className="breaker">
              <span className="sr-only">Mains power</span>
              <span aria-hidden="true" className="breaker-lever" />
            </button>
            <p id="power-help" className="font-display text-base leading-snug text-softwhite lg:text-right">
              {isOff ? "The power is out." : power === "back" ? "The power is back." : "The power is on."}
              <br /><span className="text-emerald-glow">{isOff ? "Bring it back" : "Cut it"}</span>
            </p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/15 bg-obsidian">
        <ul aria-label="What keeps working" aria-live={touched ? "polite" : "off"} className="wrap grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
          {places.map((p) => (
            <li key={p.name} className="border-b border-white/10 py-5 sm:py-7 lg:border-b-0">
              <span className="flex items-center gap-2.5 font-display text-lg font-semibold text-softwhite"><span aria-hidden="true" className="h-2.5 w-2.5 bg-emerald-glow" />{p.name}</span>
              <span className="mt-1.5 block leading-relaxed text-platinum lg:min-h-[3.4rem]">{p[power]}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
