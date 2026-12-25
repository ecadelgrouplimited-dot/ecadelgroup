import Link from "next/link";
import { projects } from "@/lib/projects";
import { platforms } from "@/lib/platforms";
import { sectors } from "@/lib/sectors";
import { services } from "@/lib/services";
import { SITE, whatsappLink } from "@/lib/site";
import Logo from "./Logo";

const columns = [
  { title: "Work", links: projects.map((p) => ({ label: p.card.title, href: `/work/${p.slug}` })) },
  { title: "Services", links: services.map((s) => ({ label: s.name, href: `/services/${s.slug}` })) },
  { title: "Platforms", links: platforms.map((p) => ({ label: p.name, href: `/platforms/${p.slug}` })) },
  {
    title: "Company",
    links: [
      ...sectors.map((s) => ({ label: `Guide: ${s.name.toLowerCase()}`, href: `/sectors/${s.slug}` })),
      { label: "About", href: "/about" }, { label: "Labs", href: "/labs" }, { label: "Contact", href: "/contact" },
      { label: "Privacy", href: "/legal#privacy" }, { label: "Terms", href: "/legal#terms" },
      { label: "Cookies", href: "/legal#cookies" }, { label: "Data processing", href: "/legal#dpa" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-obsidian pb-28 pt-16 sm:pb-24">
      <div className="wrap">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_3fr]">
          <div>
            <Logo />
            <p className="mt-6 max-w-xs text-[15px] leading-relaxed text-platinum/85">Systems that keep working when the power doesn’t. Designed and owned in Kampala, Uganda.</p>
            <address className="mt-6 space-y-1 text-[15px] not-italic">
              <a className="flex min-h-[32px] items-center text-softwhite hover:text-emerald-glow" href={`mailto:${SITE.email}`}>{SITE.email}</a>
              <a className="flex min-h-[32px] items-center text-softwhite hover:text-emerald-glow" href={SITE.phone.href}>Call {SITE.phone.display}</a>
              <a className="flex min-h-[32px] items-center text-softwhite hover:text-emerald-glow" href={whatsappLink("Hello Ecadel Group, I would like to talk about a project.")}>WhatsApp {SITE.whatsapp.display}</a>
              <a className="flex min-h-[32px] items-center text-softwhite hover:text-emerald-glow" href="https://x.com/ecadelgroup">X @ecadelgroup</a>
            </address>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
            {columns.map((c) => (
              <div key={c.title}>
                <h2 className="font-display text-base font-semibold text-softwhite">{c.title}</h2>
                <ul className="mt-3">
                  {c.links.map((l) => (
                    <li key={l.href}><Link href={l.href} className="inline-block py-1.5 text-[15px] leading-snug text-platinum/85 hover:text-emerald-glow">{l.label}</Link></li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <p className="mt-14 border-t border-white/10 pt-6 text-sm text-platinum/80">© {new Date().getFullYear()} {SITE.legalName}. All rights reserved.</p>
      </div>
    </footer>
  );
}
