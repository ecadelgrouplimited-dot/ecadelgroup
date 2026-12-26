import Link from "next/link";
import { serviceGroups, services } from "@/lib/services";
import Icon from "./Icon";

/** Everything we build, in four groups. */
export default function ServiceList({ heading: H, brief = false }: { heading: "h2" | "h3"; brief?: boolean }) {
  const Item = H === "h2" ? "h3" : "h4";
  return (
    <div className="space-y-14 sm:space-y-20">
      {serviceGroups.map((g) => (
        <div key={g.id} className="grid gap-6 lg:grid-cols-[1fr_2.8fr] lg:gap-12">
          <H className="font-display text-2xl font-extrabold tracking-tight text-softwhite sm:text-[1.75rem] lg:pt-6">{g.name}</H>
          <ul className="grid gap-4 sm:grid-cols-2">
            {services.filter((s) => s.group === g.id).map((s) => (
              <li key={s.slug} className="tile group relative !p-6 transition-transform duration-200 last:odd:sm:col-span-2 hover:-translate-y-1">
                <div className={brief ? "flex items-center gap-4" : ""}>
                  <span className="grid h-12 w-12 flex-none place-items-center rounded-[14px] bg-emerald-deep/10 text-emerald-glow"><Icon name={s.icon} size={24} /></span>
                  <Item className={`font-display text-xl font-bold leading-snug text-softwhite group-hover:text-emerald-glow ${brief ? "" : "mt-5"}`}>
                    <Link href={`/services/${s.slug}`} className="after:absolute after:inset-0">{s.name}</Link>
                  </Item>
                </div>
                {!brief && <p className="mt-2 leading-relaxed text-platinum">{s.summary}</p>}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
