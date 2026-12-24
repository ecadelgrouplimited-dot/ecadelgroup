"use client";

import { useState } from "react";
import ProjectCard, { type ProjectSummary } from "./ProjectCard";

export default function WorkGrid({ projects }: { projects: ProjectSummary[] }) {
  const [sector, setSector] = useState<string>("All");
  const sectors = ["All", ...new Set(projects.map((p) => p.client.sector))];
  const shown = sector === "All" ? projects : projects.filter((p) => p.client.sector === sector);

  return (
    <>
      <div role="group" aria-label="Filter by sector" className="flex flex-wrap gap-2">
        {sectors.map((s) => (
          <button key={s} type="button" aria-pressed={s === sector} onClick={() => setSector(s)}
            className="min-h-[44px] border border-white/20 px-4 text-[15px] text-platinum transition-colors hover:border-emerald-deep hover:text-softwhite aria-pressed:border-emerald-deep aria-pressed:bg-emerald-deep aria-pressed:font-semibold aria-pressed:text-obsidian">
            {s}
          </button>
        ))}
      </div>
      <p role="status" className="mt-5 text-sm text-platinum/85">
        {shown.length} {shown.length === 1 ? "project" : "projects"}{sector !== "All" && ` in ${sector.toLowerCase()}`}
      </p>
      <ul className="mt-8 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p) => <li key={p.slug}><ProjectCard project={p} /></li>)}
      </ul>
    </>
  );
}
