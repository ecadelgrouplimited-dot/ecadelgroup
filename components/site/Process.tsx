import { process } from "@/lib/services";

export default function Process() {
  return (
    <section aria-labelledby="process" className="bg-graphite py-20 sm:py-28">
      <div className="wrap">
        <h2 id="process" className="h-section">How a project runs</h2>
        <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {process.map((s, i) => (
            <li key={s.title} className="tile">
              <span aria-hidden="true" className="door">{i + 1}</span>
              <h3 className="mt-5 font-display text-xl font-bold text-softwhite">{s.title}</h3>
              <p className="mt-2.5 leading-relaxed text-platinum/90">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
