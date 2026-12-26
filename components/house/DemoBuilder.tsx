"use client";

import Link from "next/link";
import { briefLink, SITE } from "@/lib/site";
import { businesses, demoMessage, today, whens, wishes, type BusinessId } from "@/lib/the-house";
import Chips from "./Chips";
import { DemoOnWhatsApp, useVisitor } from "./Visitor";

const same = (list: readonly string[]) => list.map((v) => ({ value: v, label: v }));
const field = "mt-2 min-h-[48px] w-full rounded-xl border border-white/30 bg-obsidian px-4 text-base text-softwhite placeholder:text-platinum/80";

/** Writes the visitor's demo request while they press. Nothing is sent until they send it themselves. */
export default function DemoBuilder() {
  const { demo, change } = useVisitor();
  const b = businesses.find((x) => x.id === demo.business);
  const message = demoMessage(demo);
  return (
    <div className="grid gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
      <form aria-label="Plan your demo" onSubmit={(e) => e.preventDefault()} className="space-y-9">
        <Chips name="demo-business" legend="What do you run?" options={businesses.map((x) => ({ value: x.id, label: x.name }))} chosen={demo.business ? [demo.business] : []} onChange={([id]) => change({ business: id as BusinessId, size: undefined })} />
        {b && <Chips name="demo-size" legend="How big is it?" options={same(b.sizes)} chosen={demo.size ? [demo.size] : []} onChange={([size]) => change({ size })} />}
        <Chips many name="demo-wishes" legend="What should we show you first?" options={wishes.map((w) => ({ value: w.id, label: w.label }))} chosen={demo.wishes} onChange={(w) => change({ wishes: w })} />
        <Chips name="demo-today" legend="What do you use today?" options={same(today)} chosen={demo.today ? [demo.today] : []} onChange={([t]) => change({ today: t })} />
        <Chips name="demo-when" legend="When suits you?" options={same(whens)} chosen={demo.when ? [demo.when] : []} onChange={([when]) => change({ when })} />
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="font-display text-lg font-semibold text-softwhite">Your name <span className="font-sans text-base font-normal text-platinum">(optional)</span>
            <input className={`${field} font-sans font-normal`} autoComplete="name" maxLength={60} value={demo.name} onChange={(e) => change({ name: e.target.value })} />
          </label>
          <label className="font-display text-lg font-semibold text-softwhite">Your town <span className="font-sans text-base font-normal text-platinum">(optional)</span>
            <input className={`${field} font-sans font-normal`} autoComplete="address-level2" maxLength={60} value={demo.town} onChange={(e) => change({ town: e.target.value })} />
          </label>
        </div>
      </form>

      <section aria-labelledby="your-message" className="self-start rounded-[22px] border-2 border-emerald-deep p-5 sm:p-7 lg:sticky lg:top-28">
        <h3 id="your-message" className="font-display text-xl font-semibold text-softwhite">Your message is ready</h3>
        <p className="mt-5 whitespace-pre-line break-words rounded-2xl rounded-tr-none bg-[#D9FDD3] px-5 py-4 leading-relaxed text-ink">{message}</p>
        <div className="mt-6 flex flex-col gap-3">
          <DemoOnWhatsApp label="Send it on WhatsApp" />
          <Link href={briefLink("The House HMS demo", message)} className="btn btn-line">Send it by email instead</Link>
        </div>
        <p className="mt-5 leading-relaxed text-platinum">You can change the words before you send. The demo takes about 20 minutes. Prefer to talk? <a href={SITE.phone.href} className="link">Call {SITE.phone.display}</a></p>
      </section>
    </div>
  );
}
