import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import LegacyHashRedirect from "@/components/LegacyHashRedirect";
import CallToAction from "@/components/site/CallToAction";
import PlatformList from "@/components/site/PlatformList";
import ProjectCard from "@/components/site/ProjectCard";
import ServiceList from "@/components/site/ServiceList";
import Testimonials from "@/components/site/Testimonials";
import WhatsAppIcon from "@/components/site/WhatsAppIcon";
import AnySize from "@/components/story/AnySize";
import Blackout from "@/components/story/Blackout";
import Realities from "@/components/story/Realities";
import Skyline from "@/components/story/Skyline";
import { projects } from "@/lib/projects";
import { reberonHotel as lead } from "@/lib/projects/reberon-hotel";
import { pageMeta } from "@/lib/seo";
import { whatsappLink } from "@/lib/site";

const title = "Ecadel Group | Software and systems built for Africa";
export const metadata: Metadata = {
  ...pageMeta({ title, description: "Ecadel Group builds software and systems of any kind and size, designed in Kampala to keep working through blackouts and lost connections. Tell us what must not stop.", path: "/" }),
  title: { absolute: title },
};

export default function Home() {
  const others = projects.filter((p) => p.slug !== lead.slug && p.card.image);
  return (
    <>
      <LegacyHashRedirect />

      <Blackout scene={<Skyline />}>
        <h1 className="h-page max-w-[17ch] lg:!text-[4.5rem]">If it can’t survive a blackout, it isn’t made for Africa</h1>
        <p className="lead mt-6 !max-w-[46ch] !text-softwhite">Ecadel builds software and systems of every size, starting from how this continent really works.</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href={whatsappLink("Hello Ecadel Group, I would like to talk about a system we need.")} target="_blank" rel="noopener noreferrer" className="btn btn-main"><WhatsAppIcon /> Tell us what must not stop</a>
          <Link href="/services" className="btn btn-line bg-obsidian/50">See what we build</Link>
        </div>
      </Blackout>

      <Realities />
      <AnySize />

      <section aria-labelledby="services" className="py-20 sm:py-32">
        <div className="wrap">
          <h2 id="services" className="h-section mb-12">Where people usually start</h2>
          <ServiceList heading="h3" brief />
          <p className="border-t border-white/20 pt-9 text-lg text-platinum">Not on the list? <Link href="/contact#brief" className="link">Describe it to us</Link>. If it can be built in software, we want to hear about it.</p>
        </div>
      </section>

      <section aria-labelledby="proof" className="night relative isolate overflow-hidden">
        <div className="absolute inset-y-0 right-0 -z-20 w-full lg:w-[68%]"><Image src="/assets/work/reberon-hotel/hotel-dusk.webp" alt="" fill sizes="(min-width: 1024px) 68vw, 100vw" className="object-cover object-[50%_60%] brightness-125" /></div>
        <div className="absolute inset-0 -z-10 bg-obsidian/70 lg:bg-transparent lg:bg-gradient-to-r lg:from-obsidian lg:from-[32%] lg:to-transparent lg:to-[62%]" />
        <div className="absolute inset-x-0 top-0 -z-10 h-1/2 bg-gradient-to-b from-obsidian to-transparent" />
        <div className="wrap flex min-h-[620px] flex-col justify-center py-20">
          <h2 id="proof" className="h-page max-w-[16ch]">On Mount Elgon the internet drops. The hotel doesn’t stop.</h2>
          <p className="lead mt-6 !max-w-[50ch] !text-softwhite">Reberon Hotel runs its rooms, restaurant, bar, stores and staff on one system. When the connection goes, reception and the tills keep working.</p>
          <div><Link href={`/work/${lead.slug}`} className="btn btn-main mt-9">Read the Reberon story</Link></div>
        </div>
      </section>

      <section aria-labelledby="work" className="py-20 sm:py-28">
        <div className="wrap">
          <h2 id="work" className="h-section">Also at work today</h2>
          <ul className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {others.slice(0, 3).map((p) => <li key={p.slug}><ProjectCard project={p} heading="h3" /></li>)}
          </ul>
          <Link href="/work" className="link mt-12 py-2 text-lg">See all client work</Link>
        </div>
      </section>

      <section aria-labelledby="platforms" className="border-t border-white/10 bg-graphite py-20 sm:py-28">
        <div className="wrap">
          <h2 id="platforms" className="h-section max-w-[20ch]">We also build for ourselves</h2>
          <p className="lead mb-12 mt-5">Seven platforms of our own, designed and owned in Kampala. Three are open today and four are on the way.</p>
          <PlatformList heading="h3" />
        </div>
      </section>

      <Testimonials />
      <CallToAction heading="What must not stop?" text="Tell us what has to keep working when the lights go out. That is where we begin." subject="A new system" />
    </>
  );
}
