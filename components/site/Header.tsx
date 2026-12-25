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
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const current = (href: string) =>
    pathname === href ? "page" as const : pathname.startsWith(`${href}/`) ? "true" as const : undefined;

  return (
    <header className="sticky top-0 z-[100] border-b border-white/10 bg-obsidian/95 backdrop-blur-md">
      <div className="wrap flex h-[72px] items-center justify-between gap-4">
        <Logo />
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={current(l.href)}
                  className="inline-flex h-11 items-center border-b-2 border-transparent px-3.5 text-[15px] text-platinum transition-colors hover:text-softwhite aria-[current]:border-emerald-deep aria-[current]:text-softwhite"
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
          <Link href="/contact#brief" className="btn btn-main hidden !min-h-[44px] !py-2 sm:inline-flex">Start a project</Link>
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
      <nav id="mobile-menu" aria-label="Main, small screens" hidden={!open} className="border-t border-white/10 bg-obsidian lg:hidden">
        <ul className="wrap py-4">
          {NAV.map((l) => (
            <li key={l.href}>
              <Link href={l.href} aria-current={current(l.href)} className="flex min-h-[52px] items-center border-b border-white/10 font-display text-xl text-softwhite aria-[current]:text-emerald-glow">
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
