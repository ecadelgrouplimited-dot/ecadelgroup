import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CallToAction from "@/components/site/CallToAction";
import Faqs from "@/components/site/Faqs";
import PageHeader from "@/components/site/PageHeader";
import ProjectCard from "@/components/site/ProjectCard";
import { getProject } from "@/lib/projects";
import { getSector, sectors } from "@/lib/sectors";
import { JsonLd, ORG_ID, abs, pageMeta } from "@/lib/seo";
import { getService } from "@/lib/services";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => sectors.map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getSector((await params).slug);
  return s ? pageMeta({ ...s.seo, path: `/sectors/${s.slug}`, type: "article" }) : {};
}

export default async function SectorPage({ params }: Props) {
  const s = getSector((await params).slug);
  if (!s) notFound();
  const proof = s.projects.map(getProject).filter((p) => p !== undefined);
  const service = getService(s.service);

  return (
    <>
      <JsonLd data={{ "@type": "Article", headline: s.seo.title, description: s.seo.description, url: abs(`/sectors/${s.slug}`), author: { "@id": ORG_ID }, publisher: { "@id": ORG_ID }, dateModified: "2026-12-25" }} />
      <PageHeader trail={[{ label: "Services", href: "/services" }, { label: s.name, href: `/sectors/${s.slug}` }]} title={s.headline} intro={s.intro} place={s.place} reality={s.reality} />
      <section aria-labelledby="losses" className="py-20 sm:py-28">
        <div className="wrap">
          <h2 id="losses" className="h-section max-w-[20ch]">{s.losses.heading}</h2>
          <ul className="mt-12 grid gap-x-12 sm:grid-cols-2">
            {s.losses.items.map((i) => (
              <li key={i.title} className="border-t border-white/20 py-7">
                <h3 className="font-display text-2xl font-semibold tracking-tight text-softwhite">{i.title}</h3>
                <p className="mt-2 max-w-[44ch] text-lg leading-relaxed text-platinum">{i.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section aria-labelledby="ask" className="border-y border-white/10 bg-graphite py-20 sm:py-28">
        <div className="wrap">
          <h2 id="ask" className="h-section">Six questions to ask before you pay</h2>
          <ol className="mt-12">
            {s.ask.map((q, i) => (
              <li key={q.question} className="grid gap-x-8 gap-y-2 border-t border-white/15 py-7 lg:grid-cols-[3rem_1.2fr_1fr]">
                <span aria-hidden="true" className="font-display text-2xl font-semibold text-emerald-glow">{i + 1}</span>
                <h3 className="font-display text-xl font-semibold leading-snug text-softwhite sm:text-2xl">{q.question}</h3>
                <p className="max-w-[50ch] leading-relaxed text-platinum">{q.why}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section aria-labelledby="proof" className="py-20 sm:py-28">
        <div className="wrap">
          <h2 id="proof" className="h-section">How we answered them</h2>
          <ul className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {proof.map((p) => <li key={p.slug}><ProjectCard project={p} heading="h3" /></li>)}
          </ul>
          {service && <p className="mt-14 text-lg text-platinum">See what is included in <Link href={`/services/${service.slug}`} className="link">{service.name}</Link></p>}
        </div>
      </section>
      <div className="border-t border-white/10"><Faqs faqs={s.faqs} /></div>
      <CallToAction {...s.callToAction} />
    </>
  );
}
