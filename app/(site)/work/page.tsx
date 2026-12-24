import type { Metadata } from "next";
import CallToAction from "@/components/site/CallToAction";
import PageHeader from "@/components/site/PageHeader";
import { summarise } from "@/components/site/ProjectCard";
import WorkGrid from "@/components/site/WorkGrid";
import { projects } from "@/lib/projects";
import { JsonLd, abs, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Client work: hotels, transport, security and more",
  description: "Websites and management systems Ecadel Group has built for clients in Uganda, the United Kingdom and Canada, including Reberon Hotel and FLEETS.HQ.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <JsonLd data={{ "@type": "ItemList", name: "Client work by Ecadel Group", itemListElement: projects.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.card.title, url: abs(`/work/${p.slug}`) })) }} />
      <PageHeader trail={[{ label: "Work", href: "/work" }]} title="Already holding, every day" place="hotel"
        intro="Some of the systems our clients rely on. They show how we work, and only part of what we can build." />
      <div className="wrap py-14 sm:py-20"><WorkGrid projects={projects.map(summarise)} /></div>
      <CallToAction heading="Yours could be next" text="Tell us what your business does and where it gets stuck. We’ll tell you what we would build." subject="A new project" />
    </>
  );
}
