import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ClientProject } from "@/lib/projects/types";
import { briefLink } from "@/lib/site";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import { FramedPicture } from "./Viewer";

const host = (url: string) => new URL(url).host.replace(/^www\./, "");

export function CaseHero({ project: p }: { project: ClientProject }) {
  const { hero } = p;
  const onPhoto = hero.image?.kind === "photo";
  const trail = [{ label: "Work", href: "/work" }, { label: p.card.title, href: `/work/${p.slug}` }];

  const words = (
    <>
      <p className={`font-display text-base font-medium ${onPhoto ? "text-snow" : "text-emerald-glow"}`}>{hero.label}</p>
      <h1 className={`h-page mt-4 max-w-[16ch] ${onPhoto ? "!text-snow" : ""}`}>{hero.headline}</h1>
      <p className={`mt-6 max-w-[56ch] text-lg leading-relaxed ${onPhoto ? "text-snow/95" : "text-platinum/90"}`}>{hero.intro}</p>
      <div className="mt-9 flex flex-col gap-3 sm:flex-row">
        <Link href={briefLink(p.callToAction.subject)} className="btn btn-main">Request a system like this</Link>
        {p.liveUrl && (
          <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className={onPhoto ? "btn border border-snow/60 text-snow hover:bg-snow hover:text-ink" : "btn btn-line"}>
            Visit {host(p.liveUrl)} <ArrowUpRight size={17} aria-hidden="true" /><span className="sr-only">(opens in a new tab)</span>
          </a>
        )}
      </div>
    </>
  );

  if (onPhoto && hero.image) {
    return (
      <div className="relative isolate flex min-h-[min(860px,92svh)] flex-col justify-between bg-ink">
        <Image src={hero.image.src} alt={hero.image.alt} fill priority sizes="100vw" className="-z-10 object-cover object-[35%_center]" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/55 to-ink/20" />
        <div className="wrap pt-6"><Breadcrumbs trail={trail} onPhoto /></div>
        <div className="wrap pb-14 pt-40 sm:pb-20">{words}</div>
      </div>
    );
  }
  return (
    <div className="wrap pb-16 pt-8 sm:pb-24">
      <Breadcrumbs trail={trail} />
      <div className={`mt-12 ${hero.image ? "grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]" : ""}`}>
        <div>{words}</div>
        {hero.image && <FramedPicture picture={hero.image} priority />}
      </div>
    </div>
  );
}

export function Facts({ facts }: { facts: ClientProject["facts"] }) {
  return (
    <section aria-labelledby="at-a-glance" className="border-y border-white/10 bg-graphite py-14 sm:py-16">
      <div className="wrap">
        <h2 id="at-a-glance" className="sr-only">At a glance</h2>
        <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {facts.map((f) => (
            <div key={f.label} className={f.value.length > 70 ? "sm:col-span-2" : ""}>
              <dt className="text-sm text-platinum/85">{f.label}</dt>
              <dd className="mt-1.5 text-lg leading-snug text-softwhite">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function Challenge({ challenge, highlights }: Pick<ClientProject, "challenge" | "highlights">) {
  return (
    <section aria-labelledby="challenge" className="py-20 sm:py-28">
      <div className="wrap grid gap-14 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
        <div>
          <h2 id="challenge" className="h-section max-w-[18ch]">{challenge.heading}</h2>
          <div className="mt-7 max-w-[60ch] space-y-5 text-lg leading-relaxed text-platinum/90">
            {challenge.paragraphs.map((t) => <p key={t}>{t}</p>)}
          </div>
        </div>
        {highlights && (
          <dl className="self-end border-t border-white/15">
            {highlights.map((h) => (
              <div key={h.value} className="grid grid-cols-[8.5rem_1fr] items-baseline gap-5 border-b border-white/15 py-5 sm:grid-cols-[11rem_1fr]">
                <dt className="font-display text-2xl font-bold tracking-tight text-emerald-glow sm:text-[2rem]">{h.value}</dt>
                <dd className="leading-snug text-softwhite">{h.label}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  );
}

export function Built({ built }: { built: ClientProject["built"] }) {
  const pictured = built.items.filter((i) => i.image);
  const plain = built.items.filter((i) => !i.image);
  return (
    <section aria-labelledby="built" className="border-t border-white/10 py-20 sm:py-28">
      <div className="wrap">
        <h2 id="built" className="h-section max-w-[18ch]">{built.heading}</h2>
        {pictured.length > 0 && (
          <div className="mt-14 space-y-20 sm:space-y-28">
            {pictured.map((item, i) => (
              <div key={item.title} className="rise grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
                <div className={`lg:col-span-4 ${i % 2 ? "lg:order-2" : ""}`}>
                  <h3 className="font-display text-2xl font-semibold text-softwhite sm:text-3xl">{item.title}</h3>
                  <p className="mt-4 text-lg leading-relaxed text-platinum/90">{item.text}</p>
                </div>
                <div className="lg:col-span-8">{item.image && <FramedPicture picture={item.image} sizes="(min-width: 1024px) 800px, 100vw" />}</div>
              </div>
            ))}
          </div>
        )}
        {plain.length > 0 && (
          <ul className={`grid gap-x-10 gap-y-10 sm:grid-cols-2 ${plain.length % 3 === 0 ? "lg:grid-cols-3" : ""} ${pictured.length ? "mt-20 sm:mt-28" : "mt-12"}`}>
            {plain.map((item) => (
              <li key={item.title} className="border-t-2 border-emerald-deep pt-5">
                <h3 className="font-display text-xl font-semibold text-softwhite">{item.title}</h3>
                <p className="mt-2.5 leading-relaxed text-platinum/90">{item.text}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

export function Different({ different }: { different: NonNullable<ClientProject["different"]> }) {
  return (
    <section aria-labelledby="different" className="py-20 sm:py-28">
      <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.9fr]">
        <h2 id="different" className="h-section">{different.heading}</h2>
        <ul className="border-t border-white/15">
          {different.items.map((d) => (
            <li key={d.title} className="grid gap-2 border-b border-white/15 py-6 sm:grid-cols-[1fr_1.3fr] sm:gap-8">
              <h3 className="font-display text-xl font-semibold text-softwhite">{d.title}</h3>
              <p className="leading-relaxed text-platinum/90">{d.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Day({ day }: { day: NonNullable<ClientProject["day"]> }) {
  return (
    <section aria-labelledby="day" className="relative isolate bg-ink py-24 sm:py-36">
      {day.image && <Image src={day.image.src} alt="" fill sizes="100vw" className="-z-10 object-cover" />}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/30 via-ink/40 to-ink/85" />
      <div className="wrap">
        <h2 id="day" className="h-section !text-snow">{day.heading}</h2>
        <ol className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {day.steps.map((s) => (
            <li key={s.time} className="border-t border-snow/50 pt-5">
              <h3 className="font-display text-xl font-semibold text-snow">{s.time}</h3>
              <p className="mt-2.5 leading-relaxed text-snow/95">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Results({ results }: { results: NonNullable<ClientProject["results"]> }) {
  return (
    <section aria-labelledby="results" className="py-20 sm:py-28">
      <div className="wrap">
        <h2 id="results" className="h-section">What changed</h2>
        <dl className="mt-12 grid gap-10 sm:grid-cols-3">
          {results.map((r) => (
            <div key={r.label} className="border-t-2 border-emerald-deep pt-5">
              <dt className="text-softwhite">{r.label}</dt>
              <dd className="mt-2">
                <span className="font-display text-4xl font-bold text-emerald-glow">{r.after}</span>
                {r.before && <span className="block text-platinum/90">Before: {r.before}</span>}
                <span className="mt-2 block text-sm text-platinum/85">{r.period}. Source: {r.source}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function Quote({ quote }: { quote: NonNullable<ClientProject["quote"]> }) {
  return (
    <section aria-label="Client quote" className="border-t border-white/10 bg-graphite py-20 sm:py-28">
      <figure className="wrap">
        <blockquote className="max-w-[30ch] font-serif text-4xl leading-tight text-softwhite sm:text-5xl">“{quote.text}”</blockquote>
        <figcaption className="mt-8 text-lg text-platinum/90">{quote.name}, {quote.role}</figcaption>
      </figure>
    </section>
  );
}
