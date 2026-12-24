import Link from "next/link";
import { platforms } from "@/lib/platforms";

export default function PlatformList({ heading: H }: { heading: "h2" | "h3" }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
      {platforms.map((p, i) => {
        const live = p.stage === "Available now";
        // Three live products share the first row; four in development share the rest.
        return (
          <li key={p.slug} className={`group relative flex flex-col border p-6 transition-colors hover:border-emerald-deep ${live ? "border-emerald-deep/45 bg-carbon lg:col-span-2 sm:p-8" : "border-white/15 lg:col-span-3"} ${i === 0 ? "sm:col-span-2" : ""}`}>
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
