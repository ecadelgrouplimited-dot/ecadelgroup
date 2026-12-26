import Image from "next/image";
import Link from "next/link";
import type { ClientProject } from "@/lib/projects/types";

export type ProjectSummary = Pick<ClientProject, "slug" | "status" | "card" | "client">;

export const summarise = ({ slug, status, card, client }: ClientProject): ProjectSummary => ({ slug, status, card, client });

export default function ProjectCard({ project: p, heading: H = "h2" }: { project: ProjectSummary; heading?: "h2" | "h3" }) {
  return (
    <article className="rise group relative flex h-full flex-col">
      <div className="relative aspect-[16/10] overflow-hidden rounded-[18px] bg-carbon shadow-[0_14px_40px_rgb(var(--c-shadow)/0.12)]">
        {p.card.image ? (
          <Image src={p.card.image.src} alt="" fill sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
            className="object-cover object-left-top transition-transform duration-500 group-hover:scale-[1.03]" />
        ) : (
          <div className="flex h-full items-end bg-intelligence-grid p-6">
            <span aria-hidden="true" className="font-display text-3xl font-bold leading-tight text-softwhite">{p.card.title}</span>
          </div>
        )}
      </div>
      <p className="mt-5 text-sm text-platinum/85">
        {p.client.sector} · {p.client.location}{p.status === "in-development" && " · In development"}
      </p>
      <H className="mt-1.5 font-display text-[1.35rem] font-bold tracking-tight text-softwhite group-hover:text-emerald-glow">
        {/* The link covers the whole card, and is announced once. */}
        <Link href={`/work/${p.slug}`} className="after:absolute after:inset-0">{p.card.title}</Link>
      </H>
      <p className="mt-2 leading-relaxed text-platinum/85">{p.card.text}</p>
    </article>
  );
}
