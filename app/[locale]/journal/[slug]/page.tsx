import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ReadingProgress } from "@/components/luxe/reading-progress";
import { Rise } from "@/components/luxe/sections";
import { Button } from "@/components/ui/button";
import { alternates, fill, isLocale, localHref, ogLocale } from "@/lib/i18n";
import { extra } from "@/lib/i18n/extra";
import { STORIES, storyBySlug } from "@/lib/journal";
import { DISHES, dishPhoto, price, tr } from "@/lib/carta";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return STORIES.map((s) => ({ slug: s.slug }));
}
export const dynamicParams = false;

export function generateMetadata({ params }: { params: { locale: string; slug: string } }): Metadata {
  const s = storyBySlug(params.slug);
  if (!isLocale(params.locale) || !s) return {};
  const t = s.text[params.locale];
  return {
    title: t.title,
    description: t.excerpt,
    alternates: alternates(params.locale, `/journal/${s.slug}`),
    openGraph: { type: "article", title: t.title, description: t.excerpt, locale: ogLocale[params.locale], images: [{ url: s.cover, alt: s.coverAlt[params.locale] }], modifiedTime: s.date },
  };
}

function Block({ b }: { b: string }) {
  if (b.startsWith("## ")) return <h2>{b.slice(3)}</h2>;
  if (b.startsWith("> ")) return <blockquote><p>{b.slice(2)}</p></blockquote>;
  return <p>{b}</p>;
}

export default function StoryPage({ params }: { params: { locale: string; slug: string } }) {
  const s = storyBySlug(params.slug);
  if (!isLocale(params.locale) || !s) notFound();
  const locale = params.locale;
  const j = extra(locale).journal;
  const t = s.text[locale];
  const dateFmt = new Intl.DateTimeFormat(locale === "fa" ? "fa-IR" : locale, { day: "numeric", month: "long", year: "numeric" });
  const idx = STORIES.findIndex((v) => v.slug === s.slug);
  const next = STORIES[(idx + 1) % STORIES.length];
  const dishes = s.dishes.map((id) => DISHES.find((d) => d.id === id)).filter(Boolean) as typeof DISHES;

  // Group consecutive list items so they render as one list.
  const blocks: (string | string[])[] = [];
  for (const b of t.body) {
    if (b.startsWith("- ")) {
      const last = blocks[blocks.length - 1];
      if (Array.isArray(last)) last.push(b.slice(2));
      else blocks.push([b.slice(2)]);
    } else blocks.push(b);
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: t.title,
    description: t.excerpt,
    image: `${site.url}${s.cover}`,
    dateModified: s.date,
    datePublished: s.date,
    inLanguage: locale,
    author: { "@type": "Organization", name: site.name },
    publisher: { "@type": "Organization", name: site.name },
    mainEntityOfPage: `${site.url}/${locale}/journal/${s.slug}`,
  };

  return (
    <article>
      <ReadingProgress />
      <header className="on-dark grain relative min-h-[88svh] overflow-hidden bg-noir text-cream">
        <Image src={s.cover} alt={s.coverAlt[locale]} fill priority sizes="100vw" className="animate-kenburns object-cover opacity-60" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(18,14,12,0.55)_0%,rgba(18,14,12,0.2)_40%,rgba(18,14,12,0.95)_100%)]" />
        <div className="container relative z-[2] flex min-h-[88svh] max-w-4xl flex-col justify-end pb-16 pt-40">
          <Link href={localHref(locale, "/journal")} className="mb-10 text-[0.72rem] uppercase tracking-[0.28em] text-cream/60 hover:text-saffron-light">← {j.back}</Link>
          <p className="eyebrow mb-5">{s.tag[locale]}</p>
          <h1 className="font-display text-[clamp(2.4rem,1.2rem+4.4vw,5.4rem)] leading-[1.02]">{t.title}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-cream/75">{t.excerpt}</p>
          <p className="mt-8 text-sm text-cream/50">
            {j.updated} <time dateTime={s.date}>{dateFmt.format(new Date(s.date))}</time> · {fill(j.minutes, { n: s.minutes })}
          </p>
        </div>
      </header>

      <div className="paper py-20 md:py-28">
        <div className="prose-journal container max-w-[42rem]">
          {blocks.map((b, i) =>
            Array.isArray(b) ? <ul key={i}>{b.map((li) => <li key={li}>{li}</li>)}</ul> : <Block key={i} b={b} />
          )}
        </div>

        {dishes.length > 0 && (
          <div className="container mt-24 max-w-5xl">
            <div className="mb-8 flex items-end gap-5">
              <h2 className="font-display text-3xl text-ink">{j.dishes}</h2>
              <span className="mb-2 h-px flex-1 bg-gold-line/50" />
            </div>
            <ul className="grid grid-cols-2 gap-5 md:grid-cols-4">
              {dishes.map((d) => (
                <li key={d.id}>
                  <Link href={`${localHref(locale, "/menu")}#${d.id}`} className="group block">
                    <div className="relative aspect-[4/3] overflow-hidden bg-cream-deep">
                      {d.photo && <Image src={dishPhoto(d.photo)!} alt="" fill sizes="(min-width:768px) 240px, 50vw" className="object-cover transition-transform duration-700 ease-soft group-hover:scale-105" />}
                    </div>
                    <p className="mt-3 font-display leading-snug text-ink">{d.persian && <span className="me-1 text-xs text-saffron">◆</span>}{tr(d.name, locale).split(" (")[0]}</p>
                    <p className="text-sm text-ink-soft">{price(d.price, locale)}</p>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-14 flex justify-center">
              <Button asChild variant="dark"><Link href={localHref(locale, "/reservations")}>{j.bookCta}</Link></Button>
            </div>
          </div>
        )}
      </div>

      <Link href={localHref(locale, `/journal/${next.slug}`)} className="on-dark grain group relative block overflow-hidden bg-noir text-cream">
        <Image src={next.cover} alt="" fill sizes="100vw" className="object-cover opacity-30 transition-transform duration-[1.6s] ease-soft group-hover:scale-105" />
        <Rise className="container relative z-[2] py-28 text-center md:py-36">
          <p className="eyebrow mb-5">{j.next}</p>
          <p className="mx-auto max-w-3xl font-display text-[clamp(2rem,1.2rem+3vw,4rem)] leading-[1.05] transition-colors group-hover:text-saffron-light">{next.text[locale].title}</p>
        </Rise>
      </Link>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </article>
  );
}
