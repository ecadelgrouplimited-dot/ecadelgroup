export type Picture = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  /** "phone" is framed as a handset, "screen" as a browser, "photo" is left bare. */
  kind?: "photo" | "screen" | "phone";
};

export type Button = { label: string; href: string };

/** `icon` is a name from components/site/Icon.tsx */
export type ModuleGroup = {
  name: string;
  summary: string;
  icon: string;
  tools: string[];
};

export type Sector = "Hospitality" | "Transport" | "Security" | "Construction" | "Non-profit" | "Retail";

export type ClientProject = {
  slug: string;
  /** false hides the project everywhere: list, page, related work, sitemap, search data. */
  published: boolean;
  status: "live" | "in-development";
  /** Leave out while the client's site is down. No link is shown without it. */
  liveUrl?: string;
  client: { name: string; sector: Sector; location: string };
  /** The client's colour as "R G B", one per theme. Both must be readable as text. */
  accent?: { dark: string; light: string };
  card: { title: string; text: string; tags: string[]; image?: Picture };
  hero: { label: string; headline: string; intro: string; image?: Picture };
  facts: { label: string; value: string }[];
  highlights?: { value: string; label: string }[];
  challenge: { heading: string; paragraphs: string[] };
  built: { heading: string; items: { title: string; text: string; image?: Picture }[] };
  modules?: { heading: string; intro: string; groups: ModuleGroup[]; more?: { label: string; href: string } };
  different?: { heading: string; items: { title: string; text: string }[] };
  day?: { heading: string; image?: Picture; steps: { time: string; text: string }[] };
  results?: { label: string; before?: string; after: string; period: string; source: string }[];
  /** Shown only when permission is true. */
  quote?: { text: string; name: string; role: string; permission: boolean };
  gallery?: Picture[];
  faqs?: { question: string; answer: string }[];
  callToAction: { heading: string; text: string; subject: string; primaryLabel?: string };
  /** Slugs from lib/services.ts that this project proves. */
  services: string[];
  seo: { title: string; description: string; image?: string };
  updated: string;
};
