import type { Metadata } from "next";
import CallToAction from "@/components/site/CallToAction";
import Faqs from "@/components/site/Faqs";
import PageHeader from "@/components/site/PageHeader";
import ServiceList from "@/components/site/ServiceList";
import Process from "@/components/site/Process";
import AnySize from "@/components/story/AnySize";
import { pageMeta } from "@/lib/seo";
import { generalFaqs } from "@/lib/services";

export const metadata: Metadata = pageMeta({
  title: "What we build: software and systems of every kind",
  description: "Management systems, government and civic platforms, payments, transport, health, AI, data and apps. Built in Kampala to work through blackouts, at any size.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHeader trail={[{ label: "Services", href: "/services" }]} title="If software can do it, we can build it" intro="Any kind of system, for one person or a whole country. This list shows where people usually start. It isn’t the limit." place="shop" />
      <div className="wrap py-14 sm:py-20"><ServiceList heading="h2" /></div>
      <AnySize />
      <Process />
      <Faqs faqs={generalFaqs} />
      <CallToAction heading="Is yours not on the list?" text="Describe the problem in your own words. Working out what to build is our job." subject="Something not on the list" />
    </>
  );
}
