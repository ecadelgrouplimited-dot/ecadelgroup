"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Languages } from "lucide-react";
import { track } from "@/lib/events";
import { googleTranslated, languages } from "@/lib/languages";

export default function LanguageMenu({ current = "en" }: { current?: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const isHome = pathname === "/" || languages.some((l) => l.page === pathname);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); button.current?.focus(); } };
    const onPointer = (e: PointerEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => { document.removeEventListener("keydown", onKey); document.removeEventListener("pointerdown", onPointer); };
  }, [open]);

  return (
    <div ref={box} className="relative" onBlur={(e) => { if (e.relatedTarget && !box.current?.contains(e.relatedTarget)) setOpen(false); }}>
      <button ref={button} type="button" aria-expanded={open} aria-controls="languages" aria-label="Language" title="Language" onClick={() => setOpen(!open)}
        className="flex h-11 w-11 items-center justify-center text-platinum transition-colors hover:text-emerald-glow">
        <Languages size={19} aria-hidden="true" />
      </button>
      <div id="languages" hidden={!open} className="absolute -right-12 top-full z-10 w-64 border border-white/15 bg-carbon py-2 shadow-2xl sm:right-0">
        <ul>
          {languages.map((l) => {
            const own = l.code === "en" ? (isHome ? "/" : pathname) : isHome ? l.page : undefined;
            const here = l.code === current;
            return (
              <li key={l.code}>
                <a href={own ?? googleTranslated(isHome ? "/" : pathname, l.code)} hrefLang={l.code} aria-current={here ? "true" : undefined} onClick={() => track("language", l.code)}
                  className="flex min-h-[44px] items-center justify-between gap-3 px-4 text-softwhite hover:bg-graphite hover:text-emerald-glow aria-[current]:text-emerald-glow">
                  <span lang={l.code}>{l.name}</span>
                  {!own && <span className="text-sm text-platinum">by Google</span>}
                </a>
              </li>
            );
          })}
        </ul>
        <p className="border-t border-white/10 px-4 pb-1 pt-3 text-sm leading-snug text-platinum">“By Google” opens this page on Google Translate. It can make mistakes.</p>
      </div>
    </div>
  );
}
