import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Inter, Inter_Tight } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { SmoothScroll } from "@/components/smooth-scroll";
import { LocaleProvider } from "@/components/locale-provider";
import { alternates, dirOf, getDictionary, isLocale, locales, ogLocale } from "@/lib/i18n";
import { site } from "@/lib/site";
import { SiteAnalytics } from "@/components/site-analytics";
import { CookieConsent } from "@/components/cookie-consent";

const display = Inter_Tight({ subsets: ["latin"], weight: ["300", "400", "500"], style: ["normal", "italic"], variable: "--font-display", display: "swap" });
const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const farsi = localFont({ src: "../fonts/vazirmatn-arabic.woff2", weight: "100 900", variable: "--font-farsi", display: "swap" });

export const dynamicParams = false;
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  if (!isLocale(params.locale)) return {};
  const t = getDictionary(params.locale);
  return {
    metadataBase: new URL(site.url),
    title: { default: t.meta.siteTitle, template: `%s · ${site.name}` },
    description: t.meta.description,
    alternates: alternates(params.locale, ""),
    openGraph: { type: "website", locale: ogLocale[params.locale], siteName: site.name, title: t.meta.siteTitle, description: t.meta.description },
    twitter: { card: "summary_large_image" },
  };
}

export const viewport: Viewport = { themeColor: "#121212" };

const restaurant = {
  "@type": "Restaurant",
  "@id": `${site.url}/#restaurant`,
  name: site.name,
  alternateName: ["Azafran Persico", "Restaurante Azafrán Pérsico"],
  servesCuisine: ["Persian", "Mediterranean", "Spanish"],
  priceRange: "€€",
  telephone: site.phone.tel,
  url: site.url,
  image: `${site.url}/opengraph-image.jpg`,
  hasMenu: `${site.url}/es/menu`,
  hasMap: site.mapsLink,
  sameAs: [site.instagram.url],
  address: { "@type": "PostalAddress", streetAddress: site.address.street, addressLocality: "Barcelona", addressRegion: "Cataluña", postalCode: "08037", addressCountry: "ES" },
  openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], opens: "11:30", closes: "23:59" }, { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday"], opens: "18:00", closes: "23:59" }],
  acceptsReservations: "True",
};

// Tells Google that this domain is the restaurant's own website, and which name to show for it.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    restaurant,
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: `${site.url}/`,
      name: site.name,
      alternateName: ["Azafran Persico", "azafranpersico.com"],
      publisher: { "@id": `${site.url}/#restaurant` },
    },
  ],
};

export default function LocaleLayout({ children, params }: { children: React.ReactNode; params: { locale: string } }) {
  if (!isLocale(params.locale)) notFound();
  const locale = params.locale;
  const t = getDictionary(locale);
  return (
    <html lang={locale} dir={dirOf(locale)} className={`${display.variable} ${sans.variable} ${farsi.variable}`}>
      <body>
        <LocaleProvider locale={locale} t={t}>
          <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[60] focus:bg-ink focus:px-4 focus:py-3 focus:text-noir">
            {t.nav.skip}
          </a>
          <CookieConsent />
          <SmoothScroll />
          <Nav />
          <main id="main" className="relative z-[1]">{children}</main>
          <Footer />
        </LocaleProvider>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <SiteAnalytics />
      </body>
    </html>
  );
}
