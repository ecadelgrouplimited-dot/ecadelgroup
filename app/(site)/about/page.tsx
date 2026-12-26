import type { Metadata } from "next";
import Link from "next/link";
import Leadership from "@/components/sections/Leadership";
import CallToAction from "@/components/site/CallToAction";
import PageHeader from "@/components/site/PageHeader";
import { platforms } from "@/lib/platforms";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "About Ecadel Group: a technology company in Kampala, Uganda",
  description: "Ecadel Group Limited is a sovereign technology company in Kampala, Uganda. We build systems for clients and run our own software products. Meet the people behind it.",
  path: "/about",
});

const beliefs = [
  { title: "Begin with how things are", text: "Most global technology assumes steady power, cheap data and rules written elsewhere. We begin with SMS, Mobile Money, offline work and local compliance." },
  { title: "Own what we depend on", text: "Africa’s systems should not be owned and run only from outside it. Data should stay under its owner’s control, and the value should stay here." },
  { title: "Build for growth", text: "African cities are among the fastest growing on earth. The systems that run them have to be made for that, not borrowed from places that stand still." },
  { title: "Stay after delivery", text: "What we learn running our own products goes into every system we deliver. We plan to be here to look after them." },
];

const fields = ["Transport and mobility", "Finance and business operations", "Government and civic services", "Public safety", "Artificial intelligence", "Health, education and community", "Hospitality and trade", "Data and decisions"];

const partners = [
  { title: "Governments and agencies", text: "Road authorities, ministries, districts and cities that want systems their own people can run." },
  { title: "NGOs and funders", text: "Organisations that have to account for every grant, often from places with weak connections." },
  { title: "Businesses", text: "From one shop to a group with branches in several countries." },
  { title: "Insurers and payment companies", text: "Partners who want to reach customers other systems leave out." },
  { title: "Universities", text: "Researchers working on African languages, data and public policy." },
];

const path = [
  { title: "Uganda", text: "Prove each system here first, with real clients and real conditions." },
  { title: "East Africa", text: "Take what works to neighbouring countries that share the same realities." },
  { title: "The continent", text: "Our goal is for our platforms to serve 100 million people, on systems built and owned in Africa." },
];

export default function AboutPage() {
  const open = platforms.filter((p) => p.stage === "Available now"), coming = platforms.filter((p) => p.stage === "In development");
  return (
    <>
      <PageHeader trail={[{ label: "About", href: "/about" }]} title="Building Africa’s intelligence infrastructure" intro="We are a sovereign technology company in Kampala. We design, build and own systems for the way Africa really works." place="clinic" />
      <section aria-labelledby="believe" className="py-20 sm:py-32">
        <div className="wrap">
          <h2 id="believe" className="h-page max-w-[18ch]">Africa needs systems made for its own reality</h2>
          <p className="lead mt-6">Ecadel Group Limited builds software and systems of every kind and size for institutions, governments, businesses and communities. This is what guides the work.</p>
          <ul className="mt-14 grid gap-5 sm:grid-cols-2">
            {beliefs.map((b) => (
              <li key={b.title} className="tile">
                <h3 className="font-display text-2xl font-bold tracking-tight text-softwhite">{b.title}</h3>
                <p className="mt-3 text-lg leading-relaxed text-platinum">{b.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Leadership />
      <section aria-labelledby="fields" className="py-20 sm:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 id="fields" className="h-section">Where we work</h2>
            <p className="lead mt-5">These are the fields we know best. They are not a limit.</p>
            <Link href="/services" className="link mt-6 py-2 text-lg">See everything we build</Link>
          </div>
          <ul className="border-t border-white/15">
            {fields.map((f) => <li key={f} className="border-b border-white/15 py-4 font-display text-xl text-softwhite sm:text-2xl">{f}</li>)}
          </ul>
        </div>
      </section>
      <section aria-labelledby="products" className="night bg-obsidian py-20 sm:py-28">
        <div className="wrap">
          <h2 id="products" className="h-section">We run our own products too</h2>
          <p className="mt-6 max-w-[60ch] text-xl leading-relaxed text-platinum">
            {open.map((p, i) => <span key={p.slug}>{i > 0 && (i === open.length - 1 ? " and " : ", ")}<Link href={`/platforms/${p.slug}`} className="text-softwhite underline decoration-emerald-deep underline-offset-4 hover:text-emerald-glow">{p.name}</Link></span>)} are open to everyone today. <Link href="/platforms/the-house-hms" className="text-softwhite underline decoration-emerald-deep underline-offset-4 hover:text-emerald-glow">The House HMS</Link> is open for demos.{" "}
            {coming.map((p, i) => <span key={p.slug}>{i > 0 && (i === coming.length - 1 ? " and " : ", ")}<Link href={`/platforms/${p.slug}`} className="text-softwhite underline decoration-emerald-deep underline-offset-4 hover:text-emerald-glow">{p.name}</Link></span>)} are in development.
          </p>
        </div>
      </section>
      <section aria-labelledby="partners" className="py-20 sm:py-28">
        <div className="wrap">
          <h2 id="partners" className="h-section">Who we want to work with</h2>
          <ul className="mt-10">
            {partners.map((p) => (
              <li key={p.title} className="grid gap-2 border-t border-white/15 py-6 lg:grid-cols-[1fr_1.5fr] lg:gap-10">
                <h3 className="font-display text-xl font-bold text-softwhite sm:text-2xl">{p.title}</h3>
                <p className="max-w-[56ch] text-lg leading-relaxed text-platinum">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section aria-labelledby="ahead" className="bg-graphite py-20 sm:py-28">
        <div className="wrap">
          <h2 id="ahead" className="h-page max-w-[20ch]">We are building for the Africa that will be</h2>
          <ol className="mt-14 grid gap-5 lg:grid-cols-3">
            {path.map((p) => (
              <li key={p.title} className="tile">
                <h3 className="font-display text-2xl font-bold text-softwhite">{p.title}</h3>
                <p className="mt-3 text-lg leading-relaxed text-platinum">{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <CallToAction heading="Build it with us" text="If you run, fund or advise something Africa depends on, we want to hear from you." subject="Partnership" />
    </>
  );
}
