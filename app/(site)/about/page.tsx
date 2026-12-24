import type { Metadata } from "next";
import CompanyOverview from "@/components/sections/CompanyOverview";
import FutureVision from "@/components/sections/FutureVision";
import Leadership from "@/components/sections/Leadership";
import Partnerships from "@/components/sections/Partnerships";
import StrategicFocus from "@/components/sections/StrategicFocus";
import WhyAfrica from "@/components/sections/WhyAfrica";
import PageHeader from "@/components/site/PageHeader";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "About Ecadel Group: a technology company in Kampala, Uganda",
  description: "Ecadel Group Limited is a technology company in Kampala, Uganda. We build systems for clients and run our own software products. Meet the people behind it.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHeader trail={[{ label: "About", href: "/about" }]} title="Building Africa’s intelligence infrastructure" intro="We are a sovereign technology company in Kampala. We design, build and own systems for the way Africa really works." place="clinic" />
      <CompanyOverview />
      <Leadership />
      <StrategicFocus />
      <WhyAfrica />
      <Partnerships />
      <FutureVision />
    </>
  );
}
