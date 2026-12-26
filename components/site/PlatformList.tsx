import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { platforms } from "@/lib/platforms";

/** `rest` leaves out the product that already has the page's own section. */
export default function PlatformList({ heading: H, rest = false }: { heading: "h2" | "h3"; rest?: boolean }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {platforms.map((p) => {
        const live = p.stage !== "In development";
        if (p.ownPage && p.image) return rest ? null : (
          <li key={p.slug} className="group relative col-span-full overflow-hidden rounded-[22px]">
            <div className="night grid items-center gap-8 p-7 sm:p-12 lg:grid-cols-[1fr_1.35fr] lg:gap-14">
              <div>
                <p className="font-semibold text-emerald-glow">{p.stage}</p>
                <H className="h-section mt-3"><Link href={`/platforms/${p.slug}`} className="after:absolute after:inset-0">{p.name}</Link></H>
                <p className="mt-4 max-w-[46ch] text-lg leading-relaxed text-platinum">{p.summary}</p>
                <span aria-hidden="true" className="btn btn-main mt-7">Look inside</span>
              </div>
              <Image src={p.image.src} alt={p.image.alt} width={1920} height={1200} sizes="(min-width: 1024px) 700px, 100vw" className="h-auto w-full rounded-[14px] shadow-2xl transition-transform duration-500 group-hover:scale-[1.015]" />
            </div>
          </li>
        );
        return (
          <li key={p.slug} className="tile group relative flex flex-col transition-transform duration-200 hover:-translate-y-1">
            <p className={`flex items-center gap-2 text-sm font-semibold ${live ? "text-emerald-glow" : "text-platinum"}`}><span aria-hidden="true" className={`h-2.5 w-2.5 rounded-full ${live ? "bg-emerald-glow" : "border-2 border-platinum"}`} />{p.stage}</p>
            <H className="mt-4 font-display text-[1.6rem] font-extrabold tracking-tight text-softwhite">
              <Link href={`/platforms/${p.slug}`} className="after:absolute after:inset-0">{p.name}</Link>
            </H>
            <p className="mt-2.5 flex-1 leading-relaxed text-platinum">{p.summary}</p>
            <ArrowRight aria-hidden="true" size={22} className="mt-6 text-emerald-glow transition-transform group-hover:translate-x-1" />
          </li>
        );
      })}
    </ul>
  );
}
