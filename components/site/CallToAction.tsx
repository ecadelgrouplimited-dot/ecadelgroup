import Link from "next/link";
import { briefLink, whatsappLink } from "@/lib/site";
import WhatsAppIcon from "./WhatsAppIcon";

export default function CallToAction({ heading, text, subject, primaryLabel = "Send a short brief" }: {
  heading: string; text: string; subject: string; primaryLabel?: string;
}) {
  return (
    <section aria-labelledby="next-step" className="night nightfall py-20 sm:py-28">
      <div className="wrap grid items-end gap-10 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <h2 id="next-step" className="h-page max-w-[16ch]">{heading}</h2>
          <p className="lead mt-5 !text-platinum">{text}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
          <Link href={briefLink(subject)} className="btn btn-main">{primaryLabel}</Link>
          <a href={whatsappLink(`Hello Ecadel Group, I would like to talk about: ${subject}.`)} target="_blank" rel="noopener noreferrer" className="btn btn-line">
            <WhatsAppIcon /> Chat on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
