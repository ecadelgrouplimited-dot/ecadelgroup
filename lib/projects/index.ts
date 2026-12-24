import type { ClientProject } from "./types";
import { reberonHotel } from "./reberon-hotel";
import { ambrosoli, einsteinRising, fleetsHq, logistics256, neptuneGuards, reberonInvestments, simonSharp } from "./others";

export type * from "./types";

/** Order here is the order on the site. */
const all: ClientProject[] = [
  reberonHotel, fleetsHq, neptuneGuards, einsteinRising, reberonInvestments, simonSharp, logistics256, ambrosoli,
];

export const projects = all.filter((p) => p.published);

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

export const projectsForService = (service: string) => projects.filter((p) => p.services.includes(service));

/** Same sector first, then shared services and tags. Unrelated projects are never returned. */
export function relatedProjects(project: ClientProject, limit = 3) {
  return projects
    .filter((p) => p.slug !== project.slug)
    .map((p) => ({
      p,
      score:
        (p.client.sector === project.client.sector ? 10 : 0) +
        2 * p.services.filter((s) => project.services.includes(s)).length +
        p.card.tags.filter((t) => project.card.tags.includes(t)).length,
    }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.p);
}
