"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { whatsappLink } from "@/lib/site";
import WhatsAppIcon from "./WhatsAppIcon";

const plain = "Hello Ecadel Group, I would like to talk about a project.";

/** Floating WhatsApp button. The message names the page the visitor is reading. */
export default function WhatsAppButton() {
  const pathname = usePathname();
  const [message, setMessage] = useState<string>(plain);

  useEffect(() => {
    // The new page's title can arrive just after the path changes.
    const t = setTimeout(() => {
      const page = document.title.split(" | ")[0];
      // A page can bring its own message.
      const own = document.querySelector<HTMLElement>("[data-whatsapp]")?.dataset.whatsapp;
      setMessage(own ?? (pathname === "/" ? plain : `Hello Ecadel Group, I was reading “${page}” on your website and would like to talk about a project.`));
    }, 400);
    return () => clearTimeout(t);
  }, [pathname]);

  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className="fab-whatsapp group fixed z-[90] flex h-14 items-center gap-2.5 rounded-full bg-[#0B7A4B] px-4 font-display text-[15px] font-semibold text-snow transition-colors hover:bg-[#096640] sm:px-5"
    >
      <WhatsAppIcon size={24} />
      <span className="sr-only sm:not-sr-only">Chat on WhatsApp</span>
      <span className="sr-only"> (opens WhatsApp)</span>
    </a>
  );
}
