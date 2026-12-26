import "./globals.css";
import HorizonBar from "../components/atelier/HorizonBar";
import Dock from "../components/atelier/Dock";
import { Analytics } from "@vercel/analytics/next";

/* The Tactile Atelier — demo layout (2026-11-14, NOT shipped).
 * Daylight-first; the theme script below runs before paint so a
 * returning visitor never flashes the wrong theme. The old Navbar
 * and Footer stay in the repo, unused. */
export const metadata = {
  metadataBase: new URL("https://musabbirrahman.dev"),
  alternates: {
    canonical: "/",
  },
  title: "Musabbir Rahman — Web Developer & Independent Builder",
  description:
    "Web developer and independent builder based in Jamalpur, Bangladesh. Founder of GolpoNeer — a calm, free home for Bangla and English stories.",
  openGraph: {
    title: "Musabbir Rahman — Web Developer & Independent Builder",
    description:
      "Web developer and independent builder based in Jamalpur, Bangladesh. Founder of GolpoNeer.",
    url: "https://musabbirrahman.dev",
    siteName: "Musabbir Rahman",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Musabbir Rahman — Web Developer & Independent Builder",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Musabbir Rahman — Web Developer & Independent Builder",
    description:
      "Web developer and independent builder based in Jamalpur, Bangladesh. Founder of GolpoNeer.",
    images: ["/og-image.jpg"],
  },
  verification: {
    google: "6qH9hGA-wv_kVEyP7m2ifDrqVuPZnPQIijTq6CS5U1w",
  },
};

/* Person structured data (2026-11-26, Google visibility plan Step 1):
 * tells search engines this site IS Musabbir Rahman and ties it to
 * his profiles. Same links as GolpoNeer's founder sameAs, minus the
 * portfolio itself. Pattern follows the installed Next 16 JSON-LD guide. */
const PERSON_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": "https://musabbirrahman.dev/#person",
  name: "Musabbir Rahman",
  url: "https://musabbirrahman.dev/",
  image: "https://musabbirrahman.dev/musabbir-rahman.jpg",
  jobTitle: "Web Developer & Independent Builder",
  description:
    "Web developer and independent builder based in Jamalpur, Bangladesh. Founder of GolpoNeer — a calm, free home for Bangla and English stories.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Jamalpur",
    addressCountry: "BD",
  },
  sameAs: [
    "https://github.com/musabbirrahman",
    "https://www.linkedin.com/in/musabbirrahman",
    "https://musabbirrahman.medium.com",
    "https://x.com/MusabbirRahman0",
    "https://www.facebook.com/dev.musabbirrahman",
    "https://musabbirrahman.me",
    "https://golponeer.com/authors/golponeer",
  ],
  affiliation: {
    "@type": "Organization",
    name: "GolpoNeer",
    url: "https://golponeer.com",
  },
  knowsAbout: ["GolpoNeer", "React", "Next.js", "Supabase", "TypeScript"],
};

const THEME_INIT = `(function(){try{var t=localStorage.getItem('atelier-theme');if(!t){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}document.documentElement.setAttribute('data-theme',t);}catch(e){document.documentElement.setAttribute('data-theme','light');}})();`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="light" className="scroll-smooth">
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(PERSON_JSON_LD).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body>
        <HorizonBar />
        {children}
        <Dock />
        <Analytics />
      </body>
    </html>
  );
}
