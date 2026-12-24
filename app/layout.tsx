import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, Instrument_Serif } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import CookieBanner from "@/components/CookieBanner";
import MotionProvider from "@/components/MotionProvider";
import CustomCursor from "@/components/CustomCursor";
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
        <CookieBanner />
        <JsonLd data={organisation} />
        {/* PAME AI Brain Clone — intelligent chat widget */}
        <Script
          src="https://pame.cc/api/clone/widget.js"
          data-slug="ecadel-group"
          data-position="bottom-left"
          data-label="◆ Ask ECADEL AI"
          data-delay="0"
          data-theme="dark"
          strategy="afterInteractive"
        />
        {/* Widget brand override — applies ECADEL gold/dark theme to the PAME button */}
        <Script id="pame-brand-override" strategy="lazyOnload">{`
          (function() {
            var GOLD = 'rgb(var(--c-gold-2))';
            var BG   = 'rgb(var(--c-raised))';
            var BORDER = 'rgb(var(--c-gold) / 0.45)';
            var SHADOW = '0 0 28px rgba(200,169,110,0.18), 0 8px 32px rgba(0,0,0,0.55)';

            function restyle(el) {
              if (!el || el._ecadelStyled || el.getAttribute('role') === 'dialog') return;
              el._ecadelStyled = true;
              el.style.cssText += [
                'background:' + BG + ' !important',
                'background-image:none !important',
                'background-color:' + BG + ' !important',
                'border:1px solid ' + BORDER + ' !important',
                'border-radius:3px !important',
                'color:' + GOLD + ' !important',
                'box-shadow:' + SHADOW + ' !important',
                'font-family:"Space Grotesk",sans-serif !important',
                'font-size:12px !important',
                'font-weight:600 !important',
                'letter-spacing:0.1em !important',
                'text-transform:uppercase !important',
                'backdrop-filter:blur(16px) !important',
                '-webkit-backdrop-filter:blur(16px) !important',
              ].join(';');
              el.querySelectorAll('*').forEach(function(c) {
                c.style.setProperty('color', GOLD, 'important');
                c.style.setProperty('fill', GOLD, 'important');
                c.style.setProperty('background', 'transparent', 'important');
              });
            }

            function findWidget() {
              /* Strategy 1 — data attribute */
              document.querySelectorAll('[data-slug="ecadel-group"]').forEach(restyle);
              /* Strategy 2 — known class patterns */
              ['pame','clone','widget-btn','chat-btn','chat-bubble'].forEach(function(k){
                document.querySelectorAll('[class*="'+k+'"],[id*="'+k+'"]').forEach(restyle);
              });
              /* Strategy 3 — fixed-position bottom-right element with high z-index */
              Array.from(document.querySelectorAll('body > div, body > button, body > a')).forEach(function(el){
                try {
                  var s = window.getComputedStyle(el);
                  if (s.position === 'fixed' && parseInt(s.zIndex) > 900) restyle(el);
                } catch(e){}
              });
            }

            /* Run on mutations + timed fallbacks */
            var obs = new MutationObserver(function(){ setTimeout(findWidget, 150); });
            function start() {
              obs.observe(document.body, { childList:true, subtree:true });
              [800,2000,4000,8000].forEach(function(t){ setTimeout(findWidget, t); });
            }
            if (document.body) { start(); }
            else { document.addEventListener('DOMContentLoaded', start); }
          })();
        `}</Script>
      </body>
    </html>
  );
}
