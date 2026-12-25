import type { MetadataRoute } from "next";
import { platforms } from "@/lib/platforms";
import { projects } from "@/lib/projects";
import { abs } from "@/lib/seo";
import { sectors } from "@/lib/sectors";
import { services } from "@/lib/services";
import { translations } from "@/lib/translations";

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
    ...sectors.map((s) => page(`/sectors/${s.slug}`)),
    ...translations.filter((t) => t.reviewed).map((t) => page(`/${t.code}`)),
    page("/platforms"),
    ...platforms.map((p) => page(`/platforms/${p.slug}`)),
    page("/about"),
    page("/labs"),
    page("/contact"),
    page("/legal"),
  ];
}
