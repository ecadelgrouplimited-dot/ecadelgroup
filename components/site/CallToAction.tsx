import Link from "next/link";
import { briefLink, whatsappLink } from "@/lib/site";
import WhatsAppIcon from "./WhatsAppIcon";

export default function CallToAction({ heading, text, subject, primaryLabel = "Send a short brief" }: {
  heading: string; text: string; subject: string; primaryLabel?: string;
}) {
  return (
    <section aria-labelledby="next-step" className="night py-24 text-center sm:py-32">
      <div className="wrap flex flex-col items-center gap-9">
        <div>
          <h2 id="next-step" className="h-page mx-auto max-w-[18ch]">{heading}</h2>
          <p className="lead mx-auto mt-5 !text-platinum">{text}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href={briefLink(subject)} className="btn btn-main">{primaryLabel}</Link>
          <a href={whatsappLink(`Hello Ecadel Group, I would like to talk about: ${subject}.`)} target="_blank" rel="noopener noreferrer" className="btn btn-line">
            <WhatsAppIcon /> Chat on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
