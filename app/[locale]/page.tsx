import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { LuxeHero } from "@/components/luxe/hero";
import { House, Manifesto, Ribbon, Rise, Saffron, Signatures } from "@/components/luxe/sections";
import { Reviews } from "@/components/reviews";
import { Button } from "@/components/ui/button";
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

  return (
    <>
      <LuxeHero />
      <Ribbon />
      <Manifesto />
      <Signatures />
      <Saffron storyHref={localHref(locale, "/journal/azafran")} />
      <House />

      {/* Journal */}
      <section className="on-dark grain bg-noir py-28 text-cream md:py-40" aria-labelledby="journal-title">
        <div className="container relative z-[2]">
          <Rise className="mb-16 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow mb-5">{x.home.journalEyebrow}</p>
              <h2 id="journal-title" className="font-display text-[clamp(2.2rem,1.2rem+3vw,4.2rem)] leading-[1.03]">{x.home.journalTitle}</h2>
            </div>
            <Link href={localHref(locale, "/journal")} className="group inline-flex items-center gap-2 self-start text-[0.78rem] font-medium uppercase tracking-[0.24em] text-saffron-light md:self-end">
              {x.home.journalCta}
              <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </Rise>
          <ul className="grid gap-x-8 gap-y-14 md:grid-cols-3">
            {STORIES.slice(0, 3).map((s, i) => (
              <li key={s.slug}>
                <Rise delay={i * 0.1}>
                  <Link href={localHref(locale, `/journal/${s.slug}`)} className="group block">
                    <div className="relative aspect-[4/5] overflow-hidden bg-noir-soft">
                      <Image src={s.cover} alt={s.coverAlt[locale]} fill sizes="(min-width:768px) 30vw, 100vw" className="object-cover transition-transform duration-[1.6s] ease-soft group-hover:scale-[1.05]" />
                    </div>
                    <p className="mt-6 text-[0.7rem] uppercase tracking-[0.28em] text-saffron-light">{s.tag[locale]} · {fill(x.journal.minutes, { n: s.minutes })}</p>
                    <h3 className="mt-3 font-display text-2xl leading-snug text-cream transition-colors group-hover:text-saffron-light">{s.text[locale].title}</h3>
                    <p className="mt-3 line-clamp-2 text-cream/60">{s.text[locale].excerpt}</p>
                  </Link>
                </Rise>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Reviews data={reviews} t={t} />

      {/* Visit */}
      <section className="on-dark grain bg-noir text-cream" aria-labelledby="visit-title">
        <div className="relative z-[2] grid lg:grid-cols-2">
          <div className="container flex flex-col justify-center py-24 md:py-32 lg:max-w-none lg:px-[max(3rem,calc((100vw-1440px)/2+3rem))]">
            <Rise>
              <p className="eyebrow mb-6">{x.home.visitEyebrow}</p>
              <h2 id="visit-title" className="font-display text-[clamp(2.2rem,1.2rem+3vw,4.2rem)] leading-[1.03]">{x.home.visitTitle}</h2>
              <address className="mt-10 not-italic text-lg leading-relaxed text-cream/80">
                {site.address.street}
                <br />
                {site.address.corner}, {site.address.city}
              </address>
              <dl className="mt-8 flex flex-wrap gap-x-12 gap-y-4">
                <div><dt className="text-sm text-cream/50">{t.hours.tueSun}</dt><dd className="font-display text-2xl" dir="ltr">11:30 – 00:00</dd></div>
                <div><dt className="text-sm text-cream/50">{t.hours.monday}</dt><dd className="font-display text-2xl">{t.hours.closed}</dd></div>
              </dl>
              <div className="mt-12 flex flex-col gap-3 sm:flex-row">
                <Button asChild variant="saffron"><Link href={localHref(locale, "/reservations")}>{x.home.book}</Link></Button>
                <Button asChild variant="light"><a href={site.phone.whatsapp} target="_blank" rel="noopener noreferrer">{x.home.whatsapp}</a></Button>
              </div>
              <a href={site.mapsLink} target="_blank" rel="noopener noreferrer" className="mt-8 inline-block border-b border-gold-line/50 pb-0.5 text-sm text-cream/70 hover:text-saffron-light">{x.home.directions}</a>
            </Rise>
          </div>
          <div className="relative min-h-[420px] lg:min-h-[640px]">
            <iframe title={t.welcome.mapTitle} src={site.mapsEmbed} className="absolute inset-0 h-full w-full border-0 [filter:grayscale(1)_invert(0.92)_sepia(0.35)_hue-rotate(-12deg)_contrast(0.9)]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </div>
      </section>
    </>
  );
}
