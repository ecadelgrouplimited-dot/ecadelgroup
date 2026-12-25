import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CallToAction from "@/components/site/CallToAction";
import Faqs from "@/components/site/Faqs";
import PageHeader from "@/components/site/PageHeader";
import ProjectCard from "@/components/site/ProjectCard";
import { platforms } from "@/lib/platforms";
import { projectsForService } from "@/lib/projects";
import { sectorForService } from "@/lib/sectors";
import { getService, services } from "@/lib/services";
import { JsonLd, ORG_ID, abs, pageMeta } from "@/lib/seo";
import { briefLink } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => services.map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getService((await params).slug);
  return s ? pageMeta({ ...s.seo, path: `/services/${s.slug}` }) : {};
}

export default async function ServicePage({ params }: Props) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const proof = projectsForService(s.slug).slice(0, 3);
  const guide = sectorForService(s.slug);
  const own = platforms.filter((p) => s.platforms?.includes(p.slug));

  return (
    <>
      <JsonLd data={{ "@type": "Service", name: s.name, description: s.seo.description, url: abs(`/services/${s.slug}`), provider: { "@id": ORG_ID }, areaServed: ["Africa", "United Kingdom", "Canada"] }} />
      <PageHeader trail={[{ label: "Services", href: "/services" }, { label: s.name, href: `/services/${s.slug}` }]} title={s.headline} intro={s.intro} place={s.place}>
        <Link href={briefLink(s.callToAction.subject)} className="btn btn-main mt-9">{s.callToAction.primaryLabel ?? "Send a short brief"}</Link>
      </PageHeader>
      <section aria-labelledby="included" className="border-t border-white/10 bg-graphite py-20 sm:py-28">
        <div className="wrap grid gap-14 lg:grid-cols-[1.9fr_1fr] lg:gap-20">
          <div>
            <h2 id="included" className="h-section">What’s included</h2>
            <ul className="mt-10 border-t border-white/15">
              {s.included.map((i) => (
                <li key={i.title} className="grid gap-1.5 border-b border-white/15 py-5 sm:grid-cols-[1fr_1.6fr] sm:gap-8">
                  <h3 className="font-display text-lg font-semibold text-softwhite">{i.title}</h3>
                  <p className="leading-relaxed text-platinum/90">{i.text}</p>
                </li>
              ))}
            </ul>
          </div>
          <aside aria-labelledby="good-for" className="self-start border border-white/15 bg-obsidian p-7 lg:sticky lg:top-28">
            <h2 id="good-for" className="font-display text-xl font-semibold text-softwhite">A good fit for</h2>
            <ul className="mt-4 space-y-3 text-platinum/90">{s.goodFor.map((g) => <li key={g}>{g}</li>)}</ul>
          </aside>
        </div>
      </section>
      <section aria-labelledby="blackout" className="night bg-obsidian py-20 sm:py-28">
        <div className="wrap">
          <h2 id="blackout" className="font-display text-xl font-semibold text-emerald-glow">When the power goes</h2>
          <p className="mt-5 max-w-[28ch] font-display text-3xl font-bold leading-[1.15] tracking-tight text-softwhite sm:text-5xl">{s.blackout}</p>
        </div>
      </section>
      {proof.length > 0 && (
        <section aria-labelledby="proof" className="py-20 sm:py-28">
          <div className="wrap">
            <h2 id="proof" className="h-section">Where we have done it</h2>
            <ul className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {proof.map((p) => <li key={p.slug}><ProjectCard project={p} heading="h3" /></li>)}
            </ul>
            {guide && <p className="mt-14 text-lg text-platinum">Comparing suppliers? Read <Link href={`/sectors/${guide.slug}`} className="link">our guide: {guide.headline.toLowerCase()}</Link></p>}
          </div>
        </section>
      )}
      {own.length > 0 && (
        <section aria-labelledby="own" className="border-t border-white/10 py-20 sm:py-28">
          <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.6fr]">
            <h2 id="own" className="h-section">Our own work in this field</h2>
            <ul>
              {own.map((p) => (
                <li key={p.slug} className="group relative border-t border-white/20 py-6">
                  <h3 className="font-display text-2xl font-semibold text-softwhite group-hover:text-emerald-glow"><Link href={`/platforms/${p.slug}`} className="after:absolute after:inset-0">{p.name}</Link></h3>
                  <p className="mt-1.5 leading-relaxed text-platinum">{p.summary}</p>
                  <p className="mt-1.5 text-sm text-emerald-glow">{p.stage}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
      <div className="border-t border-white/10"><Faqs faqs={s.faqs} /></div>
      <CallToAction {...s.callToAction} />
    </>
  );
}
