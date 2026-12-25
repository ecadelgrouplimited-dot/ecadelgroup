"use client";

import { useEffect } from "react";
import { isTranslated, translatedHref } from "@/lib/translated";

/**
 * Translators, Google's and the browser's own, swap the page's text for their own copies.
 * React then fails looking for the text it wrote, and the whole page goes blank.
 * When a piece of text has been swapped away, carry on without it.
 */
if (typeof window !== "undefined") {
  const { insertBefore, removeChild } = Node.prototype;
  Node.prototype.insertBefore = function <T extends Node>(this: Node, node: T, before: Node | null) {
    return insertBefore.call(this, node, before && before.parentNode === this ? before : null) as T;
  };
  Node.prototype.removeChild = function <T extends Node>(this: Node, node: T) {
    return node.parentNode === this ? (removeChild.call(this, node) as T) : node;
  };
}

/** Keeps the visitor in their language as they move around Google's copy of the site. */
export default function TranslatedLinks() {
  useEffect(() => {
    if (!isTranslated()) return;
    const find = (e: Event) => (e.target as Element | null)?.closest?.<HTMLAnchorElement>("a[href]");
    // Correct the address before it is used, so a new tab or a copied link works too.
    const prepare = (e: Event) => {
      const a = find(e);
      if (a && a.protocol === "https:") a.href = translatedHref(a);
    };
    const go = (e: MouseEvent) => {
      const a = find(e);
      if (!a || a.protocol !== "https:" || a.target === "_blank" || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const to = new URL(translatedHref(a));
      const samePage = to.host === location.host && to.pathname === location.pathname && to.search === location.search;
      if (samePage && to.hash) return;
      // Load the page in full. The site's own page change would lose the language.
      e.preventDefault();
      e.stopPropagation();
      location.assign(to);
    };
    const early = ["pointerdown", "focusin", "contextmenu"] as const;
    early.forEach((n) => window.addEventListener(n, prepare, true));
    window.addEventListener("click", go, true);
    return () => {
      early.forEach((n) => window.removeEventListener(n, prepare, true));
      window.removeEventListener("click", go, true);
    };
  }, []);
  return null;
}
