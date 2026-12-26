import Image from "next/image";
import Link from "next/link";
import { platforms } from "@/lib/platforms";

export default function PlatformList({ heading: H }: { heading: "h2" | "h3" }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {platforms.map((p) => {
        const live = p.stage !== "In development";
        if (p.ownPage && p.image) return (
          <li key={p.slug} className="the-house group relative col-span-full overflow-hidden">
            <div className="night grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-[1fr_1.15fr] lg:gap-14">
              <div>
                <p className="text-sm text-emerald-glow">{p.stage}</p>
                <H className="mt-3 font-display text-3xl font-bold text-softwhite sm:text-4xl"><Link href={`/platforms/${p.slug}`} className="after:absolute after:inset-0">{p.name}</Link></H>
                <p className="mt-4 max-w-[46ch] text-lg leading-relaxed text-platinum">{p.summary}</p>
                <span aria-hidden="true" className="btn btn-main mt-7">Look inside</span>
              </div>
              <Image src={p.image.src} alt={p.image.alt} width={1800} height={1125} sizes="(min-width: 1024px) 620px, 100vw" className="h-auto w-full" />
            </div>
          </li>
        );
        return (
          <li key={p.slug} className={`group relative flex flex-col border p-6 transition-colors hover:border-emerald-deep ${live ? "border-emerald-deep/45 bg-carbon sm:p-8" : "border-white/15"}`}>
            <p className={`text-sm ${live ? "text-emerald-glow" : "text-platinum/85"}`}>{p.stage}</p>
            <H className="mt-3 font-display text-2xl font-semibold text-softwhite group-hover:text-emerald-glow">
              <Link href={`/platforms/${p.slug}`} className="after:absolute after:inset-0">{p.name}</Link>
            </H>
            <p className="mt-2.5 leading-relaxed text-platinum/90">{p.summary}</p>
          </li>
        );
      })}
    </ul>
  );
}
