import type { Metadata } from "next";
import EcadelLabs from "@/components/sections/EcadelLabs";
import PageHeader from "@/components/site/PageHeader";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Ecadel Labs: research and innovation",
  description: "Ecadel Labs is the research arm of Ecadel Group in Kampala, where ideas are tested before they become products.",
  path: "/labs",
});

export default function LabsPage() {
  return (
    <>
      <PageHeader trail={[{ label: "Labs", href: "/labs" }]} title="Where ideas are tested first" intro="Ecadel Labs is our research arm. Work starts here before it becomes a product." place="school" />
      <EcadelLabs />
    </>
  );
}
