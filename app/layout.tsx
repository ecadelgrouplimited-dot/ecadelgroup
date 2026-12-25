import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, Instrument_Serif } from "next/font/google";
import "./globals.css";
import MotionProvider from "@/components/MotionProvider";
import CustomCursor from "@/components/CustomCursor";
import Track from "@/components/Track";
import TranslatedLinks from "@/components/TranslatedLinks";
import { themeScript } from "@/lib/theme";
import { JsonLd, ORG_ID } from "@/lib/seo";
import { SITE } from "@/lib/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

// Editorial serif — used for pull-quotes, testimonials, and project descriptors.
const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

// Each page sets its own title, description, address and sharing picture through
// pageMeta() in lib/seo.tsx. Only what is the same everywhere belongs here.
export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "Ecadel Group | Software and systems built for Africa", template: "%s | Ecadel Group" },
  description: "Ecadel Group builds software and systems of any kind and size, designed in Kampala to keep working through blackouts and lost connections.",
  authors: [{ name: SITE.legalName, url: SITE.url }],
  creator: SITE.legalName,
  publisher: SITE.legalName,
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-video-preview": -1, "max-image-preview": "large", "max-snippet": -1 } },
  manifest: "/site.webmanifest",
  icons: {
    icon: [{ url: "/favicon.ico", sizes: "any" }, { url: "/favicon-32x32.png", type: "image/png", sizes: "32x32" }],
    apple: [{ url: "/apple-icon.png", sizes: "180x180" }],
  },
};

const organisation = {
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORG_ID,
      name: SITE.name,
      legalName: SITE.legalName,
      url: SITE.url,
      logo: `${SITE.url}/assets/ecadel_logos_icons/ecadel_logo_dark_1200.png`,
      description: "Technology company in Kampala, Uganda. Builds software and systems of any kind and size for African conditions, and runs its own software platforms.",
      foundingDate: "2026",
      address: { "@type": "PostalAddress", addressLocality: "Kampala", addressCountry: "UG" },
      areaServed: ["Africa", "United Kingdom", "Canada"],
      founder: [{ "@type": "Person", name: "Wilson Ecaat" }, { "@type": "Person", name: "Catherine Ademun" }],
      contactPoint: { "@type": "ContactPoint", contactType: "sales", email: SITE.email, telephone: SITE.phone.display, availableLanguage: "English" },
      sameAs: ["https://x.com/ecadelgroup"],
    },
    { "@type": "WebSite", "@id": `${SITE.url}/#website`, url: SITE.url, name: SITE.name, publisher: { "@id": ORG_ID }, inLanguage: "en" },
  ],
};

// Browser UI colour — keeps the mobile address bar on-brand instead of white.
export const viewport: Viewport = {
  themeColor: "#060608",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${inter.variable} ${spaceGrotesk.variable} ${instrumentSerif.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <CustomCursor />
        <MotionProvider>{children}</MotionProvider>
        <JsonLd data={organisation} />
        <TranslatedLinks />
        <Track />
      </body>
    </html>
  );
}
