import Film from "@/components/site/Film";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FramedPicture } from "@/components/case-study/Viewer";
import CablePull from "@/components/house/CablePull";
import DemoBuilder from "@/components/house/DemoBuilder";
import { HouseAtNight, HouseMark } from "@/components/house/HouseMark";
import PartsPicker from "@/components/house/PartsPicker";
import ScreenTabs from "@/components/house/ScreenTabs";
import { DemoOnWhatsApp, VisitorProvider } from "@/components/house/Visitor";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import Faqs from "@/components/site/Faqs";
import { getPlatform } from "@/lib/platforms";
import { reberonHotel } from "@/lib/projects/reberon-hotel";
import { JsonLd, ORG_ID, abs, pageMeta } from "@/lib/seo";
import { HOUSE, beforeAfter, demoMessage, houseFaqs, ownerBrief, parts, promises, roles, team, start, story } from "@/lib/the-house";

const seo = getPlatform("the-house-hms")!.seo;
export const metadata: Metadata = pageMeta({ ...seo, path: HOUSE.path, image: "/assets/house/og.jpg" });

const { quote } = reberonHotel;

export default function TheHousePage() {
  return (
    <VisitorProvider>
      {/* The floating WhatsApp button reads its message from here. */}
      <div className="the-house" data-whatsapp={demoMessage({})}>
        <JsonLd data={{
          "@type": "SoftwareApplication", name: HOUSE.name, alternateName: "The House", description: seo.description, url: abs(HOUSE.path),
          applicationCategory: "BusinessApplication", applicationSubCategory: "Hotel management system", operatingSystem: "Windows, macOS, Linux, Android, iOS",
          image: abs("/assets/house/og.jpg"), screenshot: [ownerBrief, ...roles.map((r) => r.picture)].map((p) => abs(p.src)),
          featureList: parts.flatMap((g) => g.items.map((i) => i.name)), softwareHelp: HOUSE.overview, dateModified: HOUSE.updated,
          publisher: { "@id": ORG_ID }, author: { "@id": ORG_ID },
        }} />

        <div className="night relative isolate overflow-hidden">
          <div className="wrap relative pt-6">
            <Breadcrumbs trail={[{ label: "Platforms", href: "/platforms" }, { label: HOUSE.name, href: HOUSE.path }]} />
            <div className="grid items-end lg:grid-cols-[1.15fr_1fr]">
              <div className="pb-14 pt-12 lg:pb-28 lg:pt-20">
                <p className="flex items-center gap-3 font-display text-xl font-bold text-softwhite"><HouseMark size={30} /> {HOUSE.name}</p>
                <h1 className="h-page mt-7 max-w-[13ch] sm:!text-7xl">Your whole business under one roof</h1>
                <p className="lead mt-7 !max-w-[50ch] !text-softwhite sm:!text-xl">A hotel management system for rooms, restaurant, bar, stock, staff and money. When the internet goes, you go on selling.</p>
                <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                  <DemoOnWhatsApp label="Request a demo" />
                  <a href="#cable" className="btn btn-line">Pull the internet cable</a>
                </div>
                <p className="mt-7 max-w-[46ch] leading-relaxed text-platinum">First used at <Link href="/work/reberon-hotel" className="link">Reberon Hotel</Link>, twenty rooms on the slopes of Mount Elgon.</p>
              </div>
              <HouseAtNight className="mx-auto block w-full max-w-[340px] sm:max-w-[420px] lg:max-w-[540px]" />
            </div>
          </div>
        </div>

        <section aria-labelledby="film" className="night deep py-20 sm:py-28">
          <div className="wrap">
            <h2 id="film" className="h-section">See it in one minute</h2>
            <div className="mt-10"><Film src="/assets/house/film/the-house.mp4" captions="/assets/house/film/the-house.vtt" poster="/assets/house/film/cover.jpg" label="The House in one minute" /></div>
            <p className="mt-6 text-lg text-platinum">There are ten more short films, one for each part of the business, on <a href="https://thehouse.ecadelgroup.com" className="link">the website of The House</a>.</p>
          </div>
        </section>

        <section aria-labelledby="one-system" className="py-20 sm:py-28">
          <div className="wrap">
            <h2 id="one-system" className="h-section max-w-[22ch]">The booking book, the till, the stock sheet and the late-night spreadsheet, in one place</h2>
            <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_1.25fr] lg:items-start">
              <table className="w-full border-collapse text-left">
                <caption className="sr-only">What changes with The House</caption>
                <thead><tr className="font-display text-lg text-softwhite"><th scope="col" className="w-1/2 py-4 pr-4 font-normal">Today</th><th scope="col" className="bg-graphite px-4 pb-4 pt-4 font-semibold text-emerald-glow sm:px-5">With The House</th></tr></thead>
                <tbody>
                  {beforeAfter.map((r) => (
                    <tr key={r.before} className="align-top leading-relaxed">
                      <td className="border-t border-white/20 py-4 pr-4 text-platinum">{r.before}</td>
                      <td className="border-t border-white/20 bg-graphite px-4 py-4 font-medium text-softwhite sm:px-5">{r.after}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <FramedPicture picture={{ ...ownerBrief, caption: "The Owner Brief. All pictures on this page show Demo Lodge, a made-up business." }} />
            </div>
          </div>
        </section>

        <section aria-labelledby="story" className="bg-graphite py-20 sm:py-28">
          <div className="wrap">
            <h2 id="story" className="h-section">One guest, one night</h2>
            <p className="lead mb-12 mt-5">Follow Aisha from her booking to your evening figures. Nobody writes anything down twice.</p>
            <ScreenTabs steps={story} label="Aisha’s stay, step by step" numbered />
          </div>
        </section>

        <section aria-labelledby="cable" className="night py-20 sm:py-28">
          <div className="wrap">
            <h2 id="cable" className="h-page max-w-[15ch]">The internet goes. You don’t stop.</h2>
            <p className="lead mb-12 mt-6 !text-platinum">Most systems live on the internet and stop with it. The House can live in your building. Try it: pull the cable and see who can still work.</p>
            <CablePull />
          </div>
        </section>

        <section aria-labelledby="roles" className="py-20 sm:py-28">
          <div className="wrap">
            <h2 id="roles" className="h-section">Everybody gets their own screen</h2>
            <p className="lead mb-12 mt-5">Each person opens The House and sees their own work, and nothing that is not theirs.</p>
            <ScreenTabs steps={roles} label="Screens by job" />
          </div>
        </section>

        <section aria-labelledby="team" className="night py-20 sm:py-28">
          <div className="wrap">
            <h2 id="team" className="h-section max-w-[20ch]">Your people, from the first shift to payday</h2>
            <p className="lead mb-12 mt-5">Staff records, rosters, days off and pay sit beside the work itself.</p>
            <ScreenTabs steps={team} label="Staff and payroll screens" />
          </div>
        </section>

        <section aria-labelledby="parts" className="bg-graphite py-20 sm:py-28">
          <div className="wrap">
            <h2 id="parts" className="h-section max-w-[20ch]">Twelve parts. Switch on what you need.</h2>
            <p className="lead mb-10 mt-5">It is not only for hotels. A gym has members, not guests, and The House uses the right words for each.</p>
            <PartsPicker />
          </div>
        </section>

        <section aria-labelledby="reberon" className="night relative isolate overflow-hidden">
          <div className="absolute inset-y-0 right-0 -z-20 w-full lg:w-[68%]"><Image src="/assets/work/reberon-hotel/hotel-dusk.webp" alt="" fill sizes="(min-width: 1024px) 68vw, 100vw" className="object-cover object-[50%_60%] brightness-125" /></div>
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-obsidian/75 lg:bg-transparent lg:bg-gradient-to-r lg:from-obsidian lg:from-[34%] lg:to-transparent lg:to-[66%]" />
          <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-1/2 bg-gradient-to-b from-obsidian to-transparent" />
          <div className="wrap flex min-h-[620px] flex-col justify-center py-20">
            <h2 id="reberon" className="font-display text-xl font-bold text-emerald-glow">Reberon Hotel, Kapchorwa: our first users</h2>
            {quote?.permission && (
              <figure className="mt-6">
                <blockquote className="max-w-[24ch] font-display text-4xl font-extrabold leading-[1.12] tracking-tight text-softwhite sm:text-[3.4rem]">“{quote.text}”</blockquote>
                <figcaption className="mt-7 text-lg text-softwhite">{quote.name}, {quote.role}</figcaption>
              </figure>
            )}
            <p className="mt-7 max-w-[52ch] text-lg leading-relaxed text-platinum">Twenty rooms, a restaurant, a bar, a health club and a conference hall, in the highlands where the line can drop. The House was shaped there first.</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <DemoOnWhatsApp label="I want this for my business" showMe="how Reberon Hotel uses it" />
              <Link href="/work/reberon-hotel" className="btn btn-line">Read the Reberon story</Link>
            </div>
          </div>
        </section>

        <section aria-labelledby="trust" className="py-20 sm:py-28">
          <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.9fr]">
            <h2 id="trust" className="h-section">Four promises it keeps</h2>
            <dl className="border-t border-white/20">
              {promises.map((p) => (
                <div key={p.title} className="grid gap-2 border-b border-white/20 py-6 sm:grid-cols-[1fr_1.4fr] sm:gap-8">
                  <dt className="font-display text-xl font-bold text-softwhite">{p.title}</dt>
                  <dd className="leading-relaxed text-platinum">{p.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section aria-labelledby="start" className="bg-graphite py-20 sm:py-28">
          <div className="wrap">
            <h2 id="start" className="h-section">From the first hour to the first sale</h2>
            <p className="lead mt-5">Nine short steps set up a new business. Leave any of them and come back: The House remembers where you were.</p>
            <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {start.map((s) => (
                <li key={s.title} className="tile">
                  <h3 className="font-display text-2xl font-bold text-softwhite">{s.title}</h3>
                  <p className="mt-2.5 leading-relaxed text-platinum">{s.text}</p>
                </li>
              ))}
            </ol>
            <p className="mt-12 text-lg text-platinum">Showing it to a partner? <a href={HOUSE.overview} target="_blank" rel="noopener noreferrer" className="link">Open the five-minute overview (PDF)<span className="sr-only"> (opens in a new tab)</span></a></p>
          </div>
        </section>

        <section aria-labelledby="demo" className="night py-20 sm:py-28">
          <div className="wrap">
            <h2 id="demo" className="h-page max-w-[16ch]">See it with your own eyes</h2>
            <p className="lead mb-12 mt-6 !text-platinum">Sell a drink. Check somebody out. Then pull the cable. Press what fits you, and we’ll write the message.</p>
            <DemoBuilder />
          </div>
        </section>

        <Faqs faqs={houseFaqs} heading="What owners ask" />
      </div>
    </VisitorProvider>
  );
}
