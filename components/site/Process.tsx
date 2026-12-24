import { process } from "@/lib/services";

export default function Process() {
  return (
    <section aria-labelledby="process" className="border-y border-white/10 bg-graphite py-20 sm:py-28">
      <div className="wrap">
        <h2 id="process" className="h-section">How a project runs</h2>
        <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {process.map((s, i) => (
            <li key={s.title} className="border-t-2 border-emerald-deep pt-5">
              <span aria-hidden="true" className="font-display text-lg text-emerald-glow">{i + 1}</span>
              <h3 className="mt-2 font-display text-xl font-semibold text-softwhite">{s.title}</h3>
              <p className="mt-2.5 leading-relaxed text-platinum/90">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
