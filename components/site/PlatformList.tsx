import Link from "next/link";
import { platforms } from "@/lib/platforms";

export default function PlatformList({ heading: H }: { heading: "h2" | "h3" }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {platforms.map((p) => {
        const live = p.stage === "Available now";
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
