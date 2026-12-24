import type { MetadataRoute } from "next";
import { platforms } from "@/lib/platforms";
import { projects } from "@/lib/projects";
import { abs } from "@/lib/seo";
import { services } from "@/lib/services";

// Update when shared pages change. Client pages carry their own date.
const UPDATED = "2026-12-25";

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, lastModified = UPDATED, images?: string[]) => ({ url: abs(path), lastModified, ...(images && { images }) });
  return [
    page("/"),
    page("/work"),
    ...projects.map((p) => page(`/work/${p.slug}`, p.updated, p.hero.image && [abs(p.hero.image.src)])),
    page("/services"),
    ...services.map((s) => page(`/services/${s.slug}`)),
    page("/platforms"),
    ...platforms.map((p) => page(`/platforms/${p.slug}`)),
    page("/about"),
    page("/labs"),
    page("/contact"),
    page("/legal", "2026-01-01"),
  ];
}
