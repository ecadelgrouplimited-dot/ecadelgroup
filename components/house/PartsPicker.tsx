"use client";

import { businesses, parts, type BusinessId } from "@/lib/the-house";
import Chips from "./Chips";
import { DemoOnWhatsApp, useVisitor } from "./Visitor";

/** Choose a kind of business and see what The House starts with. */
export default function PartsPicker() {
  const { demo, change } = useVisitor();
  const b = businesses.find((x) => x.id === demo.business) ?? businesses[0];
  const on = parts.flatMap((g) => g.items).filter((i) => !b.off.includes(i.id)).length;
  return (
    <div>
      <Chips name="business" legend="What do you run?" options={businesses.map((x) => ({ value: x.id, label: x.name }))} chosen={[b.id]}
        onChange={([id]) => change({ business: id as BusinessId, size: undefined })} />
      <div className="mt-10 grid gap-8 lg:grid-cols-3">
        {parts.map((g) => (
          <div key={g.group}>
            <h3 className="font-display text-xl font-semibold text-emerald-glow">{g.group}</h3>
            <ul className="mt-4">
              {g.items.map((i) => {
                const off = b.off.includes(i.id);
                return (
                  <li key={i.id} className="flex gap-4 border-t border-white/20 py-4">
                    <span aria-hidden="true" className={`mt-1 h-6 w-[18px] shrink-0 rounded-t-full border transition-colors duration-500 ${off ? "border-white/40" : "border-[#F2B544] bg-[#F2B544]"}`} />
                    <div>
                      <p className="font-semibold text-softwhite">{i.name}{off && <span className="font-normal text-platinum"> (off at first)</span>}</p>
                      <p className="mt-0.5 leading-relaxed text-platinum">{i.text}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
      <div className="mt-6 flex flex-col items-start justify-between gap-6 border-t-2 border-emerald-deep pt-7 lg:flex-row lg:items-center">
        <p className="max-w-[60ch] text-lg leading-relaxed text-softwhite">
          <span role="status">For {b.a}, {on} of 12 parts are on from the start.</span> Switch any of them on or off later. Receipts, invoices, expenses, day close and reports are always on.
        </p>
        <DemoOnWhatsApp label={`Ask for a demo for ${b.a}`} business={b.id} className="btn btn-main shrink-0" />
      </div>
    </div>
  );
}
