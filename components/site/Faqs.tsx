import { JsonLd, faqSchema } from "@/lib/seo";

export default function Faqs({ faqs, heading = "Common questions" }: { faqs: { question: string; answer: string }[]; heading?: string }) {
  return (
    <section aria-labelledby="questions" className="py-20 sm:py-28">
      <JsonLd data={faqSchema(faqs)} />
      <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.6fr]">
        <h2 id="questions" className="h-section">{heading}</h2>
        <div className="border-t border-white/15">
          {faqs.map((f) => (
            <details key={f.question} className="group border-b border-white/15">
              <summary className="flex min-h-[64px] cursor-pointer list-none items-center justify-between gap-6 py-4 font-display text-lg font-semibold text-softwhite hover:text-emerald-glow [&::-webkit-details-marker]:hidden">
                {f.question}
                <span aria-hidden="true" className="text-2xl font-normal text-emerald-glow transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="max-w-[62ch] pb-6 leading-relaxed text-platinum/90">{f.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
