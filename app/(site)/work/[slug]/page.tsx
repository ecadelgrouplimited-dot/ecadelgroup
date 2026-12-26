import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ModuleMap from "@/components/case-study/ModuleMap";
import { Built, CaseHero, Challenge, Day, Different, Facts, Quote, Results } from "@/components/case-study/Sections";
import { Gallery } from "@/components/case-study/Viewer";
import CallToAction from "@/components/site/CallToAction";
import Faqs from "@/components/site/Faqs";
import ProjectCard from "@/components/site/ProjectCard";
import { getProject, projects, relatedProjects } from "@/lib/projects";
import { getService } from "@/lib/services";
import { JsonLd, ORG_ID, abs, pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProject((await params).slug);
  if (!p) return {};
  return pageMeta({ ...p.seo, path: `/work/${p.slug}`, type: "article" });
}

export default async function ProjectPage({ params }: Props) {
  const p = getProject((await params).slug);
  if (!p) notFound();

  const related = relatedProjects(p);
  const proves = p.services.map(getService).filter((s) => s !== undefined);
  const accent = p.accent && ({ "--a-dark": p.accent.dark, "--a-light": p.accent.light } as CSSProperties);

  return (
    <article className={accent ? "client-accent" : undefined} style={accent}>
      <JsonLd data={{
        "@type": "Article", headline: p.seo.title, description: p.seo.description, url: abs(`/work/${p.slug}`),
        dateModified: p.updated, author: { "@id": ORG_ID }, publisher: { "@id": ORG_ID },
        image: abs(p.seo.image ?? p.hero.image?.src ?? "/og-image.png"),
        about: { "@type": "Organization", name: p.client.name, ...(p.liveUrl && { url: p.liveUrl }) },
      }} />
      <CaseHero project={p} />
      <Facts facts={p.facts} />
      <Challenge challenge={p.challenge} highlights={p.highlights} />
      <Built built={p.built} />
      {p.modules && (
        <section aria-labelledby="modules" className="border-t border-white/10 bg-graphite py-20 sm:py-28">
          <div className="wrap">
            <h2 id="modules" className="h-section">{p.modules.heading}</h2>
            <p className="lead mb-12 mt-5">{p.modules.intro}</p>
            <ModuleMap groups={p.modules.groups} label={p.modules.heading} />
            {p.modules.more && <Link href={p.modules.more.href} className="btn btn-main mt-10">{p.modules.more.label}</Link>}
          </div>
        </section>
      )}
      {p.different && <Different different={p.different} />}
      {p.day && <Day day={p.day} />}
      {p.results && p.status === "live" && <Results results={p.results} />}
      {p.quote?.permission && <Quote quote={p.quote} />}
      {p.gallery && (
        <section aria-labelledby="gallery" className="py-20 sm:py-28">
          <div className="wrap">
            <h2 id="gallery" className="h-section mb-12">The place itself</h2>
            <Gallery pictures={p.gallery} />
          </div>
        </section>
      )}
      <CallToAction {...p.callToAction} />
      {p.faqs && <Faqs faqs={p.faqs} heading="Questions we hear" />}
      <section aria-labelledby="related" className="border-t border-white/10 py-20 sm:py-28">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 id="related" className="h-section">Related work</h2>
            <Link href="/work" className="link py-2">See all client work</Link>
          </div>
          <ul className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => <li key={r.slug}><ProjectCard project={r} heading="h3" /></li>)}
          </ul>
          {proves.length > 0 && (
            <p className="mt-14 flex flex-wrap gap-x-6 gap-y-2 text-lg text-platinum/90">
              Services used here: {proves.map((s) => <Link key={s.slug} href={`/services/${s.slug}`} className="link">{s.name}</Link>)}
            </p>
          )}
        </div>
      </section>
    </article>
  );
}
