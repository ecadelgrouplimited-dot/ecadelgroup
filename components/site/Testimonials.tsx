import Link from "next/link";
import { testimonials } from "@/lib/testimonials";
import { getProject } from "@/lib/projects";

export default function Testimonials() {
  return (
    <section aria-labelledby="client-words" className="border-t border-white/10 bg-graphite py-20 sm:py-28">
      <div className="wrap">
        <h2 id="client-words" className="h-section max-w-[20ch]">What clients say</h2>
        <div className="mt-12 gap-8 md:columns-2">
          {testimonials.map((t) => {
            const project = getProject(t.project);
            return (
              <figure key={t.organisation} className="mb-8 break-inside-avoid border border-white/10 bg-obsidian p-7 sm:p-9">
                <blockquote className="font-serif text-xl leading-relaxed text-softwhite">“{t.quote}”</blockquote>
                <figcaption className="mt-6 text-[15px] text-platinum/90">
                  <span className="font-semibold text-softwhite">{t.name === t.role ? t.role : `${t.name}, ${t.role}`}</span>
                  <br />
                  {project ? <Link href={`/work/${project.slug}`} className="link mt-1">{t.organisation}</Link> : t.organisation}
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
