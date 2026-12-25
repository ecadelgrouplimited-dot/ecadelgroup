import type { Metadata } from "next";
import CallToAction from "@/components/site/CallToAction";
import PageHeader from "@/components/site/PageHeader";
import PlatformList from "@/components/site/PlatformList";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Our platforms: Akili OS, Smart Business Book, Kazi OS and more",
  description: "Software products owned and run by Ecadel Group, including Akili OS, Smart Business Book and Kazi OS, all available now, and more in development.",
  path: "/platforms",
});

export default function PlatformsPage() {
  return (
    <>
      <PageHeader trail={[{ label: "Platforms", href: "/platforms" }]} title="Products we own and run" intro="We build for ourselves as well as for clients. Some are open to everyone today. Others are still in development, and we say which." place="mast" />
      <div className="wrap py-14 sm:py-20"><PlatformList heading="h2" /></div>
      <CallToAction heading="Want to work with us on one of these?" text="We welcome partners, pilot organisations and investors." subject="Platform partnership" />
    </>
  );
}
