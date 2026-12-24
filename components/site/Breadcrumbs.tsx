import Link from "next/link";
import { JsonLd, abs } from "@/lib/seo";

export type Crumb = { label: string; href: string };

export default function Breadcrumbs({ trail, onPhoto = false }: { trail: Crumb[]; onPhoto?: boolean }) {
  const all = [{ label: "Home", href: "/" }, ...trail];
  return (
    <>
      <JsonLd data={{ "@type": "BreadcrumbList", itemListElement: all.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, item: abs(c.href) })) }} />
      <nav aria-label="Breadcrumb">
        <ol className={`flex flex-wrap items-center gap-x-2 text-sm ${onPhoto ? "text-snow/90" : "text-platinum/85"}`}>
          {all.map((c, i) => (
            <li key={c.href} className="flex items-center gap-2">
              {i > 0 && <span aria-hidden="true">/</span>}
              {i === all.length - 1
                ? <span aria-current="page" className="py-2">{c.label}</span>
                : <Link href={c.href} className="py-2 underline decoration-transparent underline-offset-4 hover:decoration-current">{c.label}</Link>}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
