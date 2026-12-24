import Link from "next/link";
import { serviceGroups, services } from "@/lib/services";
import Icon from "./Icon";

/** Everything we build, in four groups. */
export default function ServiceList({ heading: H, brief = false }: { heading: "h2" | "h3"; brief?: boolean }) {
  const Item = H === "h2" ? "h3" : "h4";
  return (
    <div>
      {serviceGroups.map((g) => (
        <div key={g.id} className="grid gap-x-10 gap-y-2 border-t border-white/20 py-9 sm:py-11 lg:grid-cols-[1fr_2.6fr]">
          <H className="font-display text-2xl font-bold tracking-tight text-softwhite lg:pt-4">{g.name}</H>
          <ul className="grid gap-x-10 sm:grid-cols-2">
            {services.filter((s) => s.group === g.id).map((s) => (
              <li key={s.slug} className="group relative flex gap-4 py-4">
                <Icon name={s.icon} size={24} className="mt-1 flex-none text-emerald-glow" />
                <div>
                  <Item className="font-display text-xl font-semibold leading-snug text-softwhite group-hover:text-emerald-glow">
                    <Link href={`/services/${s.slug}`} className="after:absolute after:inset-0">{s.name}</Link>
                  </Item>
                  {!brief && <p className="mt-1.5 leading-relaxed text-platinum">{s.summary}</p>}
                </div>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
