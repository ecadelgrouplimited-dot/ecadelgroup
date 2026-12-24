import type { Metadata } from "next";
import Contact from "@/components/sections/Contact";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Contact: start a project",
  description: "Tell Ecadel Group about your project by form, WhatsApp, phone or email. Based in Kampala, working with clients in Uganda, the UK and Canada.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="night nightfall">
      <div className="wrap pt-6"><Breadcrumbs trail={[{ label: "Contact", href: "/contact" }]} /></div>
      <Contact />
    </div>
  );
}
