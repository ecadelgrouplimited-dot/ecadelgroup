import type { Metadata } from "next";
import type { ScenePlace } from "@/components/story/Skyline";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import AkiliDetails from "@/components/AkiliDetails";
import PlatformVisual from "@/components/PlatformVisual";
import CallToAction from "@/components/site/CallToAction";
import PageHeader from "@/components/site/PageHeader";
import { getPlatform, platforms } from "@/lib/platforms";
import { JsonLd, ORG_ID, abs, pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

const places: Record<string, ScenePlace> = { "smart-business-book": "shop", "kazi-os": "school", "saferoad-ug": "depot", hapa: "shop", proseq: "clinic" };

export const dynamicParams = false;
export const generateStaticParams = () => platforms.filter((p) => !p.ownPage).map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getPlatform((await params).slug);
  return p ? pageMeta({ ...p.seo, path: `/platforms/${p.slug}` }) : {};
}

export default async function PlatformPage({ params }: Props) {
  const p = getPlatform((await params).slug);
  if (!p) notFound();
  const live = p.stage === "Available now";

  return (
    <>
      <JsonLd data={{
        "@type": live ? "SoftwareApplication" : "WebPage", name: p.name, description: p.seo.description, url: p.url ?? abs(`/platforms/${p.slug}`), publisher: { "@id": ORG_ID },
        ...(live && { applicationCategory: p.category, operatingSystem: p.os }),
        ...(live && p.free && { offers: { "@type": "Offer", price: "0", priceCurrency: "USD" } }),
      }} />
      <PageHeader trail={[{ label: "Platforms", href: "/platforms" }, { label: p.name, href: `/platforms/${p.slug}` }]} title={p.tagline} intro={p.summary} place={places[p.slug] ?? "mast"}>
        <p className="mt-5 text-softwhite">{p.name} · {p.stage}</p>
        {(p.url || p.docs) && (
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            {p.url && <a href={p.url} target="_blank" rel="noopener noreferrer" className="btn btn-main">Open {new URL(p.url).host} <ArrowUpRight size={17} aria-hidden="true" /><span className="sr-only">(opens in a new tab)</span></a>}
            {p.docs && <a href={p.docs} target="_blank" rel="noopener noreferrer" className="btn btn-line">Read the documentation<span className="sr-only">(opens in a new tab)</span></a>}
          </div>
        )}
      </PageHeader>
      {p.visual === "akili" ? <AkiliDetails /> : (
        <section aria-labelledby="about-product" className="border-t border-white/10 bg-graphite py-20 sm:py-28">
          <div className="wrap grid items-center gap-14 lg:grid-cols-2">
            <div>
              <h2 id="about-product" className="h-section">{live ? "What it does" : "What we are building"}</h2>
              <div className="mt-6 space-y-5 text-lg leading-relaxed text-platinum/90">{p.description.map((d) => <p key={d}>{d}</p>)}</div>
              <ul className="mt-9 grid gap-x-8 sm:grid-cols-2">{p.features.map((f) => <li key={f} className="border-t border-white/15 py-3 text-softwhite">{f}</li>)}</ul>
            </div>
            {p.visual && <PlatformVisual visual={p.visual} />}
          </div>
        </section>
      )}
      <CallToAction heading={live ? `Use ${p.name} in your organisation` : `Follow ${p.name}`} text={live ? "Ask us about setting it up, training your team or connecting it to your other systems." : "Tell us if you would like to pilot it, partner on it or hear when it launches."} subject={p.name} />
    </>
  );
}
