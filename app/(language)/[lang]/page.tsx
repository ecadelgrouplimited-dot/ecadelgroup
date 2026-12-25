import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import LanguageMenu from "@/components/site/LanguageMenu";
import Logo from "@/components/site/Logo";
import ThemeToggle from "@/components/site/ThemeToggle";
import WhatsAppIcon from "@/components/site/WhatsAppIcon";
import Skyline from "@/components/story/Skyline";
import { realityIds } from "@/lib/realities";
import { pageMeta } from "@/lib/seo";
import { SITE, whatsappLink } from "@/lib/site";
import { getTranslation, homeLanguages, translations } from "@/lib/translations";

type Props = { params: Promise<{ lang: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => translations.map((t) => ({ lang: t.code }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = getTranslation((await params).lang);
  if (!t) return {};
  const meta = pageMeta({ title: t.title, description: t.description, path: `/${t.code}` });
  return { ...meta, title: { absolute: t.title }, alternates: { canonical: `/${t.code}`, languages: homeLanguages() }, ...(!t.reviewed && { robots: { index: false, follow: true } }) };
}

/** One complete page in the visitor's language, for people who would otherwise leave. */
export default async function LanguagePage({ params }: Props) {
  const t = getTranslation((await params).lang);
  if (!t) notFound();
  const chat = whatsappLink(t.message);

  return (
    <div lang={t.code}>
      <a href="#main" className="skip-link">{t.skip}</a>
      <header className="sticky top-0 z-[100] border-b border-white/10 bg-obsidian/95 backdrop-blur-md">
        <div className="wrap flex h-[72px] items-center justify-between gap-4">
          <Logo />
          <div className="flex items-center gap-1" lang="en">
            <LanguageMenu current={t.code} />
            <ThemeToggle />
          </div>
        </div>
      </header>
      <main id="main" tabIndex={-1} className="outline-none">
        <div data-power="off" data-reality="power" className="night nightfall relative isolate overflow-hidden">
          <div className="absolute inset-0 -z-10"><Skyline place="shop" /></div>
          <div className="wrap pb-[240px] pt-14 lg:flex lg:min-h-[640px] lg:flex-col lg:justify-center lg:py-20">
            <div className="lg:max-w-[680px]">
              <h1 className="h-page">{t.headline}</h1>
              <p className="lead mt-6 !max-w-[42ch] !text-softwhite">{t.intro}</p>
              <a href={chat} target="_blank" rel="noopener noreferrer" className="btn btn-main mt-9"><WhatsAppIcon /> {t.whatsapp}</a>
            </div>
          </div>
        </div>
        <section aria-labelledby="why" className="py-20 sm:py-28">
          <div className="wrap">
            <h2 id="why" className="h-section max-w-[24ch]">{t.why.heading}</h2>
            <p className="lead mt-6">{t.why.text}</p>
            <ul className="mt-12">
              {realityIds.map((id) => (
                <li key={id} className="grid gap-2 border-t border-white/15 py-7 lg:grid-cols-[1fr_1.4fr] lg:gap-10">
                  <h3 className="font-display text-2xl font-semibold tracking-tight text-softwhite">{t.realities[id].title}</h3>
                  <p className="max-w-[56ch] text-lg leading-relaxed text-platinum">{t.realities[id].text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <section aria-labelledby="build" className="border-y border-white/10 bg-graphite py-20 sm:py-28">
          <div className="wrap">
            <h2 id="build" className="h-section">{t.build.heading}</h2>
            <p className="lead mt-5">{t.build.text}</p>
            <ul className="mt-10 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
              {t.build.items.map((i) => <li key={i} className="border-t border-white/15 py-4 font-display text-lg text-softwhite">{i}</li>)}
            </ul>
          </div>
        </section>
        <section aria-labelledby="proof" className="night relative isolate overflow-hidden">
          <Image src="/assets/work/reberon-hotel/hotel-dusk.webp" alt="" fill sizes="100vw" className="-z-20 object-cover object-[50%_60%]" />
          <div className="absolute inset-0 -z-10 bg-obsidian/75" />
          <div className="wrap py-24 sm:py-32">
            <h2 id="proof" className="h-page max-w-[20ch]">{t.proof.heading}</h2>
            <p className="lead mt-6 !text-softwhite">{t.proof.text}</p>
            <Link href="/work/reberon-hotel" className="btn btn-main mt-9">{t.proof.link}</Link>
          </div>
        </section>
        <section aria-labelledby="steps" className="py-20 sm:py-28">
          <div className="wrap">
            <h2 id="steps" className="h-section">{t.steps.heading}</h2>
            <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
              {t.steps.items.map((s, i) => (
                <li key={s.title} className="border-t-2 border-emerald-deep pt-5">
                  <span aria-hidden="true" className="font-display text-lg text-emerald-glow">{i + 1}</span>
                  <h3 className="mt-2 font-display text-xl font-semibold text-softwhite">{s.title}</h3>
                  <p className="mt-2.5 leading-relaxed text-platinum">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
        <section aria-labelledby="end" className="night nightfall py-20 sm:py-28">
          <div className="wrap">
            <h2 id="end" className="h-page max-w-[20ch]">{t.end.heading}</h2>
            <p className="lead mt-5 !text-platinum">{t.end.text}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href={chat} target="_blank" rel="noopener noreferrer" className="btn btn-main"><WhatsAppIcon /> {t.whatsapp}</a>
              <a href={`mailto:${SITE.email}`} className="btn btn-line">{t.write}</a>
            </div>
          </div>
        </section>
      </main>
      <footer className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-10 text-platinum">
        <p>© {new Date().getFullYear()} {SITE.legalName}, Kampala</p>
        <Link href="/" hrefLang="en" className="link py-2">{t.english}</Link>
      </footer>
    </div>
  );
}
