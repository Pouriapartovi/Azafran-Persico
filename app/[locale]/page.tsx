import { Accent } from "@/components/accent";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { LuxeHero } from "@/components/luxe/hero";
import { MenuExplorer } from "@/components/luxe/menu-explorer";
import { Events, House, Manifesto, Rise, SaffronNote } from "@/components/luxe/sections";
import { Reviews } from "@/components/reviews";
import { fill, getDictionary, isLocale, localHref } from "@/lib/i18n";
import { extra } from "@/lib/i18n/extra";
import { getGoogleReviews } from "@/lib/google-reviews";
import { STORIES } from "@/lib/journal";
import { site } from "@/lib/site";

// Refresh the page (and its Google reviews) every 6 hours.
export const revalidate = 21600;

export default async function Home({ params }: { params: { locale: string } }) {
  if (!isLocale(params.locale)) notFound();
  const locale = params.locale;
  const t = getDictionary(locale);
  const x = extra(locale);
  const reviews = await getGoogleReviews(locale);
  const rating = reviews?.rating ? reviews.rating.toFixed(1) : site.rating;

  return (
    <>
      <LuxeHero rating={locale === "en" ? rating : locale === "fa" ? rating.replace(".", "٫").replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]) : rating.replace(".", ",")} />
      <MenuExplorer />
      <Manifesto />
      <House />
      <Events />
      <SaffronNote />

      {/* Journal */}
      <section className="py-12 md:py-16" aria-labelledby="journal-title">
        <div className="container">
          <Rise className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow mb-3">{x.home.journalEyebrow}</p>
              <h2 id="journal-title" className="font-display text-[clamp(2.2rem,1.3rem+2.8vw,4.2rem)] font-light leading-[1.03]"><Accent text={x.home.journalTitle} /></h2>
            </div>
            <Link href={localHref(locale, "/journal")} className="ulink self-start text-[1.05rem] md:self-end">{x.home.journalCta}<ArrowUpRight className="h-4 w-4" /></Link>
          </Rise>
          <ul className="grid gap-x-6 gap-y-12 md:grid-cols-3">
            {STORIES.slice(0, 3).map((s, i) => (
              <li key={s.slug}>
                <Rise delay={i * 0.1}>
                  <Link href={localHref(locale, `/journal/${s.slug}`)} className="group block bg-mist">
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <Image src={s.cover} alt={s.coverAlt[locale]} fill sizes="(min-width:768px) 31vw, 100vw" className="object-cover transition-transform duration-[1.4s] ease-soft group-hover:scale-[1.05]" />
                    </div>
                    <div className="p-6 md:p-7">
                      <p className="text-[0.82rem] text-ink-soft">{s.tag[locale]} · {fill(x.journal.minutes, { n: s.minutes })}</p>
                      <h3 className="mt-2 font-display text-[1.6rem] font-light leading-snug">{s.text[locale].title}</h3>
                      <p className="mt-2 line-clamp-2 text-ink-soft">{s.text[locale].excerpt}</p>
                    </div>
                  </Link>
                </Rise>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Reviews data={reviews} t={t} />

      {/* Visit */}
      <section className="pb-12 pt-6 md:pb-16 md:pt-8" aria-labelledby="visit-title">
        <div className="container grid gap-12 lg:grid-cols-12 lg:items-center">
          <Rise className="relative border border-rose-tint/70 bg-[#FFFDF9]/75 p-7 backdrop-blur-[2px] sm:p-10 lg:col-span-5">
            <span className="absolute start-0 top-0 h-px w-24 bg-accent" aria-hidden="true" />
            <p className="eyebrow mb-3">{x.home.visitEyebrow}</p>
            <h2 id="visit-title" className="font-display text-[clamp(2.2rem,1.3rem+2.8vw,4.2rem)] font-light leading-[1.03]"><Accent text={x.home.visitTitle} /></h2>
            <address className="mt-8 not-italic text-[1.15rem] leading-relaxed">
              {site.address.street}
              <br />
              <span className="text-ink-soft">{site.address.cornerBy[locale] ?? site.address.corner}, {site.address.city}</span>
            </address>
            <p className="mt-6 text-[1.15rem]">{x.home.announce}</p>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Link href={localHref(locale, "/reservations")} className="cta cta-main text-[1.15rem]">{x.home.book}</Link>
              <a href={site.phone.whatsapp} target="_blank" rel="noopener noreferrer" className="cta text-[1.05rem]">{x.home.whatsapp}</a>
              <a href={site.mapsLink} target="_blank" rel="noopener noreferrer" className="cta text-[1.05rem]">{x.home.directions}</a>
              <a href={`tel:${site.phone.tel}`} dir="ltr" className="cta text-[1.05rem]">{site.phone.display}</a>
              <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" dir="ltr" className="cta text-[1.05rem]">{site.instagram.handle}</a>
            </div>
          </Rise>
          <Rise delay={0.1} className="relative aspect-[4/3] overflow-hidden bg-mist lg:col-span-7">
            <iframe title={t.welcome.mapTitle} src={site.mapsEmbed} className="absolute inset-0 h-full w-full border-0 grayscale" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </Rise>
        </div>
      </section>
    </>
  );
}
