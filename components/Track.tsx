"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { track } from "@/lib/events";

/** Counts page views, and the links that turn a reader into a client. */
export default function Track() {
  const pathname = usePathname();
  useEffect(() => track("page"), [pathname]);
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a) return;
      if (a.host === "wa.me") track("whatsapp");
      else if (a.protocol === "tel:") track("call");
      else if (a.protocol === "mailto:") track("email");
      else if (a.protocol.startsWith("http") && a.host !== location.host) track("client-site", a.host);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
  return null;
}
