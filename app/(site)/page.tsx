import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import LegacyHashRedirect from "@/components/LegacyHashRedirect";
import CallToAction from "@/components/site/CallToAction";
import PlatformList from "@/components/site/PlatformList";
import Film from "@/components/site/Film";
import Gallery from "@/components/site/Gallery";
import ProjectCard from "@/components/site/ProjectCard";
import ServiceList from "@/components/site/ServiceList";
import Testimonials from "@/components/site/Testimonials";
import WhatsAppIcon from "@/components/site/WhatsAppIcon";
import AnySize from "@/components/story/AnySize";
import Realities from "@/components/story/Realities";
import RealityStage from "@/components/story/RealityStage";
import Skyline from "@/components/story/Skyline";
import { projects } from "@/lib/projects";
import { reberonHotel as lead } from "@/lib/projects/reberon-hotel";
import { pageMeta } from "@/lib/seo";
import { whatsappLink } from "@/lib/site";
import { homeLanguages } from "@/lib/translations";

const title = "Ecadel Group | Software and systems built for Africa";
export const metadata: Metadata = {
  ...pageMeta({ title, description: "Ecadel Group builds software and systems of any kind and size, designed in Kampala to keep working through blackouts and lost connections. Tell us what must not stop.", path: "/" }),
  title: { absolute: title },
  alternates: { canonical: "/", languages: homeLanguages() },
};

export default function Home() {
  const others = projects.filter((p) => p.slug !== lead.slug && p.card.image);
  return (
    <>
      <LegacyHashRedirect />

      <div className="night relative isolate overflow-hidden">
        <div className="wrap relative z-10 flex flex-col justify-center pb-6 pt-14 lg:min-h-[min(820px,calc(100svh-72px))] lg:py-20">
          <h1 className="font-display text-[2.9rem] font-extrabold leading-[1.04] tracking-[-0.035em] text-softwhite sm:text-[4.2rem] lg:max-w-[10.5ch] lg:text-[5rem]">Systems that keep working <span className="hot">when the power doesn’t.</span></h1>
          <p className="lead mt-6 !max-w-[36ch] !text-softwhite">Software of any kind and size, designed and built in Kampala for the way Africa really works.</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href={whatsappLink("Hello Ecadel Group, I would like to talk about a system we need.")} target="_blank" rel="noopener noreferrer" className="btn btn-main"><WhatsAppIcon /> Tell us what must not stop</a>
            <Link href="/work" className="btn btn-line">See our work</Link>
          </div>
          <p className="mt-10 max-w-[44ch] text-platinum">For businesses, governments, NGOs and institutions.</p>
        </div>
        <Gallery />
      </div>

      <section aria-labelledby="flagship" className="night deep py-20 sm:py-28">
        <div className="wrap">
          <h2 id="flagship" className="h-page max-w-[18ch]">The House: a whole business <span className="hot">under one roof.</span></h2>
          <p className="lead mt-5">Our own system for hotels, restaurants and gyms. Rooms, tills, stock, staff and money in one place. One minute, with sound.</p>
          <div className="mt-10"><Film src="/assets/house/film/the-house.mp4" captions="/assets/house/film/the-house.vtt" poster="/assets/house/film/cover.jpg" label="The House in one minute" /></div>
          <ul className="mt-6 grid gap-5 sm:grid-cols-3">
            {[["home", "What needs you, first thing", 1200], ["till", "One order, entered once", 1125], ["team", "Who is in, and who is late", 1200]].map(([file, text, height]) => (
              <li key={file} className="overflow-hidden rounded-[18px] bg-carbon">
                <Image src={`/assets/house/${file}.webp`} alt="" width={1920} height={Number(height)} sizes="(min-width: 640px) 400px, 100vw" className="aspect-[16/10] w-full object-cover object-top" />
                <p className="px-5 py-4 font-display font-semibold text-softwhite">{text}</p>
              </li>
            ))}
          </ul>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row"><Link href="/platforms/the-house-hms" className="btn btn-main">Look inside The House</Link><a href="https://thehouse.ecadelgroup.com" className="btn btn-line">Visit its own website</a></div>
        </div>
      </section>

      <Realities />

      <RealityStage scene={<Skyline />}>
        <Link href="/services" className="btn btn-main">See what we build</Link>
      </RealityStage>

      <section aria-labelledby="platforms" className="bg-graphite py-20 sm:py-28">
        <div className="wrap">
          <h2 id="platforms" className="h-section max-w-[20ch]">More that we own and run</h2>
          <p className="lead mb-12 mt-5">Our own platforms, designed in Kampala. Some are open to everyone today, and the rest are on the way.</p>
          <PlatformList heading="h3" rest />
        </div>
      </section>


      <section aria-labelledby="proof" className="night relative isolate overflow-hidden">
        <div className="absolute inset-y-0 right-0 -z-20 w-full lg:w-[68%]"><Image src="/assets/work/reberon-hotel/hotel-dusk.webp" alt="" fill sizes="(min-width: 1024px) 68vw, 100vw" className="object-cover object-[50%_60%] brightness-125" /></div>
        <div className="absolute inset-0 -z-10 bg-obsidian/70 lg:bg-transparent lg:bg-gradient-to-r lg:from-obsidian lg:from-[32%] lg:to-transparent lg:to-[62%]" />
        <div className="absolute inset-x-0 top-0 -z-10 h-1/2 bg-gradient-to-b from-obsidian to-transparent" />
        <div className="wrap flex min-h-[620px] flex-col justify-center py-20">
          <h2 id="proof" className="h-page max-w-[16ch]">On Mount Elgon the internet drops. The hotel doesn’t stop.</h2>
          <p className="lead mt-6 !max-w-[50ch] !text-softwhite">Reberon Hotel runs its rooms, restaurant, bar, stores and staff on one system. When the connection goes, reception and the tills keep working.</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row"><Link href="/platforms/the-house-hms" className="btn btn-main">See The House, its system</Link><Link href={`/work/${lead.slug}`} className="btn btn-line">Read the Reberon story</Link></div>
        </div>
      </section>

      <section aria-labelledby="services" className="py-20 sm:py-32">
        <div className="wrap">
          <h2 id="services" className="h-section mb-12">Where people usually start</h2>
          <ServiceList heading="h3" brief />
          <p className="mt-12 text-lg text-platinum">Not on the list? <Link href="/contact#brief" className="link">Describe it to us</Link>. If it can be built in software, we want to hear about it.</p>
        </div>
      </section>

      <section aria-labelledby="work" className="bg-graphite py-20 sm:py-28">
        <div className="wrap">
          <h2 id="work" className="h-section">Also at work today</h2>
          <ul className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {others.slice(0, 3).map((p) => <li key={p.slug}><ProjectCard project={p} heading="h3" /></li>)}
          </ul>
          <Link href="/work" className="link mt-12 py-2 text-lg">See all client work</Link>
        </div>
      </section>

      <AnySize />
      <Testimonials />
      <CallToAction heading="What must not stop?" text="Tell us what has to keep working when the lights go out. That is where we begin." subject="A new system" />
    </>
  );
}
