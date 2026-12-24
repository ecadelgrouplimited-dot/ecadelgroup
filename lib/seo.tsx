import type { Metadata } from "next";
import { SITE } from "./site";

export const ORG_ID = `${SITE.url}/#organization`;
export const abs = (path: string) => new URL(path, SITE.url).toString();

export function JsonLd({ data }: { data: object }) {
  // "<" is escaped so that text in the data can never close the script tag.
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c") }} />;
}

export function pageMeta({ title, description, path, image = "/og-image.png", type = "website" }: {
  title: string; description: string; path: string; image?: string; type?: "website" | "article";
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, type, siteName: SITE.name, locale: "en_GB", images: [{ url: image, width: 1200, height: 630, alt: title }] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export const faqSchema = (faqs: { question: string; answer: string }[]) => ({
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
});
