import Link from "next/link";
import { testimonials } from "@/lib/testimonials";
import { getProject } from "@/lib/projects";

export default function Testimonials() {
  return (
    <section aria-labelledby="client-words" className="py-20 sm:py-28">
      <div className="wrap">
        <h2 id="client-words" className="h-section max-w-[20ch]">What clients say</h2>
        <div className="mt-12 gap-6 md:columns-2">
          {testimonials.map((t) => {
            const project = getProject(t.project);
            return (
              <figure key={t.organisation} className="tile mb-6 break-inside-avoid sm:!p-9">
                <blockquote className="font-display text-[1.2rem] font-semibold leading-[1.55] text-softwhite">“{t.quote}”</blockquote>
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
