import type { Metadata, Viewport } from "next";
import { Anuphan, Cormorant_Garamond } from "next/font/google";
import "../app/globals.css";
import { locales, type Locale } from "@/lib/content";
import { site } from "@/lib/site";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-serif",
});
const th = Anuphan({
  subsets: ["thai", "latin"],
  weight: ["200", "300", "400", "500"],
  variable: "--font-th",
});

const paths: Record<Locale, string> = { th: "/", en: "/en" };
const ogLocale: Record<Locale, string> = { th: "th_TH", en: "en_US" };

/** Per-language metadata; each language's root layout exports the result. */
export function buildMetadata(lang: Locale): Metadata {
  const { meta } = locales[lang];
  return {
    metadataBase: new URL(site.url),
    title: { default: meta.title, template: `%s | ${site.name}` },
    description: meta.description,
    keywords: [...site.keywords],
    applicationName: site.name,
    authors: [{ name: site.name }],
    creator: site.name,
    alternates: { canonical: paths[lang], languages: { th: paths.th, en: paths.en, "x-default": paths.th } },
    openGraph: {
      type: "website",
      locale: ogLocale[lang],
      alternateLocale: ogLocale[lang === "th" ? "en" : "th"],
      url: paths[lang],
      siteName: site.name,
      title: meta.title,
      description: meta.description,
      images: [{ url: "/og.png", width: 1200, height: 630, alt: site.name }],
    },
    twitter: { card: "summary_large_image", title: meta.title, description: meta.description, images: ["/og.png"] },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large" },
    },
    category: "health",
  };
}

export const viewport: Viewport = {
  themeColor: "#0A0B2E",
  width: "device-width",
  initialScale: 1,
};

function jsonLd(lang: Locale) {
  const c = locales[lang];
  return {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    additionalType: "https://schema.org/BeautySalon",
    name: site.name,
    description: c.meta.description,
    url: `${site.url}${lang === "th" ? "" : paths[lang]}`,
    telephone: site.telephoneHref,
    image: `${site.url}/og.png`,
    priceRange: "฿฿",
    address: {
      "@type": "PostalAddress",
      streetAddress: c.address,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "11:30",
      closes: "20:00",
    },
    sameAs: [site.social.facebook, site.social.line, site.social.instagram],
  };
}

/** The <html> shell shared by the Thai (/) and English (/en) root layouts. */
export function Shell({ lang, children }: { lang: Locale; children: React.ReactNode }) {
  return (
    <html lang={lang} className={`${serif.variable} ${th.variable}`}>
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(lang)) }} />
      </body>
    </html>
  );
}
