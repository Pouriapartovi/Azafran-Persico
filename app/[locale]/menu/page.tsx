import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/page-hero";
import { Carta } from "@/components/luxe/carta";
import { SaffronFlowers } from "@/components/luxe/saffron-flowers";
import { alternates, getDictionary, isLocale } from "@/lib/i18n";
import { extra } from "@/lib/i18n/extra";
import { DISHES, SECTIONS, dishPhoto, tr } from "@/lib/carta";
import { site } from "@/lib/site";
import type { Locale } from "@/lib/i18n/config";

// The whole carta as structured data, so Google can read dishes and prices straight from the page.
function menuJsonLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "Menu",
    name: `${site.name} · ${extra(locale).carta.title}`,
    url: `${site.url}/${locale}/menu`,
    inLanguage: locale,
    hasMenuSection: SECTIONS.map((s) => ({
      "@type": "MenuSection",
      name: tr(s.name, locale),
      hasMenuItem: DISHES.filter((d) => d.section === s.id).map((d) => ({
        "@type": "MenuItem",
        name: tr(d.name, locale),
        ...(d.desc ? { description: tr(d.desc, locale) } : {}),
        ...(d.photo ? { image: `${site.url}${dishPhoto(d.photo)}` } : {}),
        offers: { "@type": "Offer", price: d.price.toFixed(2), priceCurrency: "EUR" },
      })),
    })).filter((s) => s.hasMenuItem.length > 0),
  };
}

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  if (!isLocale(params.locale)) return {};
  const t = getDictionary(params.locale);
  return { title: t.meta.menu, description: t.meta.menuDescription, alternates: alternates(params.locale, "/menu") };
}

export default function MenuPage({ params }: { params: { locale: string } }) {
  if (!isLocale(params.locale)) notFound();
  const c = extra(params.locale).carta;
  return (
    <>
      <PageHero eyebrow="Azafrán Pérsico" title={c.title} image="/img/place/terrace-3.jpg" alt="" position="50% 62%">
        <p>{c.intro}</p>
      </PageHero>
      {/* the same hanging saffron flowers as on the home page; guests from the table QR codes land here */}
      <div className="relative h-32 md:h-36">
        <SaffronFlowers />
      </div>
      <Carta />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(menuJsonLd(params.locale)) }} />
    </>
  );
}
