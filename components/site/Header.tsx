"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { NAV } from "@/lib/site";
import LanguageMenu from "./LanguageMenu";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); button.current?.focus(); }
    };
    // The menu fills a phone. The page behind it stays where it is, and a wider window closes it.
    const wide = window.matchMedia("(min-width: 1024px)");
    const onWide = () => { if (wide.matches) setOpen(false); };
    document.documentElement.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => { document.documentElement.style.overflow = ""; document.removeEventListener("keydown", onKey); wide.removeEventListener("change", onWide); };
  }, [open]);

  const current = (href: string) =>
    pathname === href ? "page" as const : pathname.startsWith(`${href}/`) ? "true" as const : undefined;

  return (
    <header className="night sticky top-0 z-[100] bg-obsidian">
      <div className="wrap flex h-[72px] items-center justify-between gap-4">
        <Logo />
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={current(l.href)}
                  className="inline-flex h-11 items-center rounded-full px-4 font-display text-[15px] font-semibold text-platinum transition-colors hover:text-softwhite aria-[current]:bg-carbon aria-[current]:text-softwhite"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-0 sm:gap-1">
          <LanguageMenu />
          <ThemeToggle />
          <Link href="/contact#brief" className="btn btn-main ml-2 hidden !min-h-[44px] !px-5 !py-2 !text-[15px] sm:inline-flex">Start a project</Link>
          <button
            ref={button}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
            className="flex h-11 w-11 items-center justify-center text-softwhite lg:hidden"
          >
            {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>
      <nav id="mobile-menu" aria-label="Main, small screens" hidden={!open} className="absolute inset-x-0 top-full h-[calc(100dvh-72px)] overflow-y-auto overscroll-contain bg-obsidian lg:hidden">
        <ul className="wrap py-4">
          {NAV.map((l) => (
            <li key={l.href}>
              <Link href={l.href} aria-current={current(l.href)} className="flex min-h-[60px] items-center border-b border-white/10 font-display text-[1.35rem] font-bold text-softwhite aria-[current]:text-emerald-glow">
                {l.label}
              </Link>
            </li>
          ))}
          <li className="pt-5"><Link href="/contact#brief" className="btn btn-main w-full">Start a project</Link></li>
        </ul>
      </nav>
    </header>
  );
}
