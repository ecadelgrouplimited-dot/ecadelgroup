import type { Metadata } from "next";
import CallToAction from "@/components/site/CallToAction";
import PageHeader from "@/components/site/PageHeader";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Ecadel Labs: research and innovation",
  description: "Ecadel Labs is the research arm of Ecadel Group in Kampala, where ideas are tested before they become products.",
  path: "/labs",
});

const questions = [
  { title: "How long can a system run alone?", text: "Records made on many devices, for hours or days, that agree with each other when the connection returns." },
  { title: "Can AI be useful here, and affordable?", text: "Agents that check their own work, choose a cheaper model when it is good enough, and keep going when one fails. Akili OS grew from this." },
  { title: "What follows from a decision?", text: "Ways to show leaders what a choice will touch, in what order, and when it becomes hard to undo. This is the idea behind PROSEQ." },
  { title: "Can software speak the way people do?", text: "Interfaces for people who speak several languages, or who read little." },
];
const doing = [
  { title: "Shared foundations", text: "Parts used by every Ecadel system are built and tested here first." },
  { title: "Work with universities", text: "We are looking for research partners in AI, civic technology and African languages." },
  { title: "Training", text: "We want the engineers who will run Africa’s systems to learn on them." },
  { title: "Open publication", text: "We plan to publish what we learn, so others can build on it." },
];

export default function LabsPage() {
  return (
    <>
      <PageHeader trail={[{ label: "Labs", href: "/labs" }]} title="Where ideas are tested first" intro="Ecadel Labs is our research arm. Work starts here before it becomes a product." place="school" />
      <section aria-labelledby="questions" className="py-20 sm:py-32">
        <div className="wrap">
          <h2 id="questions" className="h-page max-w-[16ch]">The questions we are working on</h2>
          <ul className="mt-14">
            {questions.map((q) => (
              <li key={q.title} className="grid gap-3 border-t border-white/20 py-8 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
                <h3 className="font-display text-2xl font-semibold leading-tight tracking-tight text-softwhite sm:text-[2rem]">{q.title}</h3>
                <p className="max-w-[52ch] text-lg leading-relaxed text-platinum">{q.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section aria-labelledby="doing" className="border-t border-white/10 bg-graphite py-20 sm:py-28">
        <div className="wrap">
          <h2 id="doing" className="h-section">What the Labs are for</h2>
          <ul className="mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2">
            {doing.map((d) => (
              <li key={d.title} className="border-t-2 border-emerald-deep pt-5">
                <h3 className="font-display text-xl font-semibold text-softwhite sm:text-2xl">{d.title}</h3>
                <p className="mt-2.5 text-lg leading-relaxed text-platinum">{d.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CallToAction heading="Have a question worth testing?" text="We work with universities, funders and institutions." subject="Research with Ecadel Labs" />
    </>
  );
}
