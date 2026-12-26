"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import WhatsAppIcon from "@/components/site/WhatsAppIcon";
import { whatsappLink } from "@/lib/site";
import { demoMessage, type BusinessId, type Demo } from "@/lib/the-house";

type Visitor = { demo: Demo; change: (part: Partial<Demo>) => void };
const Context = createContext<Visitor | null>(null);

/** What the visitor has told us so far. Every demo button on the page uses it. */
export function VisitorProvider({ children }: { children: ReactNode }) {
  const [demo, setDemo] = useState<Demo>({ wishes: [], name: "", town: "" });
  return <Context.Provider value={{ demo, change: (part) => setDemo((d) => ({ ...d, ...part })) }}>{children}</Context.Provider>;
}

export function useVisitor() {
  const v = useContext(Context);
  if (!v) throw new Error("useVisitor needs VisitorProvider around it");
  return v;
}

/** Opens WhatsApp with a demo request already written. `showMe` names the part of the page it was pressed in. */
export function DemoOnWhatsApp({ label, showMe, business, className = "btn btn-main" }: { label: ReactNode; showMe?: string; business?: BusinessId; className?: string }) {
  const { demo } = useVisitor();
  return (
    <a href={whatsappLink(demoMessage(business ? { ...demo, business } : demo, showMe))} target="_blank" rel="noopener noreferrer" className={className}>
      <WhatsAppIcon /> <span>{label}</span><span className="sr-only"> (opens WhatsApp)</span>
    </a>
  );
}
