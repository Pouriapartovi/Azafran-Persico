import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Rise } from "@/components/luxe/sections";
import { alternates, fill, isLocale, localHref } from "@/lib/i18n";
import { extra } from "@/lib/i18n/extra";
import { STORIES } from "@/lib/journal";

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  if (!isLocale(params.locale)) return {};
  const j = extra(params.locale).journal;
  return { title: j.title.replace(/\.$/, ""), description: j.intro, alternates: alternates(params.locale, "/journal") };
}

export default function JournalPage({ params }: { params: { locale: string } }) {
  if (!isLocale(params.locale)) notFound();
  const locale = params.locale;
  const j = extra(locale).journal;
  const [lead, ...rest] = STORIES;
  const dateFmt = new Intl.DateTimeFormat(locale === "fa" ? "fa-IR" : locale, { day: "numeric", month: "long", year: "numeric" });
  return (
    <div className="on-dark grain bg-noir text-cream">
      <div className="container relative z-[2] pb-28 pt-40 md:pt-48">
        <Rise className="max-w-3xl">
          <p className="eyebrow mb-6">{j.eyebrow}</p>
          <h1 className="font-display text-[clamp(2.8rem,1.4rem+5vw,6.5rem)] leading-[0.98]">{j.title}</h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-cream/70">{j.intro}</p>
        </Rise>

        <Rise className="mt-20">
          <Link href={localHref(locale, `/journal/${lead.slug}`)} className="group grid items-center gap-10 lg:grid-cols-12">
            <div className="relative aspect-[4/3] overflow-hidden lg:col-span-7">
              <Image src={lead.cover} alt={lead.coverAlt[locale]} fill priority sizes="(min-width:1024px) 58vw, 100vw" className="object-cover transition-transform duration-[1.6s] ease-soft group-hover:scale-[1.04]" />
            </div>
            <div className="lg:col-span-5">
              <p className="text-[0.7rem] uppercase tracking-[0.28em] text-saffron-light">{lead.tag[locale]} · {fill(j.minutes, { n: lead.minutes })}</p>
              <h2 className="mt-4 font-display text-[clamp(2rem,1.2rem+2.4vw,3.4rem)] leading-[1.05] transition-colors group-hover:text-saffron-light">{lead.text[locale].title}</h2>
              <p className="mt-6 text-lg leading-relaxed text-cream/65">{lead.text[locale].excerpt}</p>
              <p className="mt-8 text-[0.78rem] font-medium uppercase tracking-[0.24em] text-saffron-light">{j.read} →</p>
            </div>
          </Link>
        </Rise>

        <div className="hairline my-20" />

        <ul className="grid gap-x-8 gap-y-16 md:grid-cols-3">
          {rest.map((s, i) => (
            <li key={s.slug}>
              <Rise delay={i * 0.1}>
                <Link href={localHref(locale, `/journal/${s.slug}`)} className="group block">
                  <div className="relative aspect-[4/5] overflow-hidden bg-noir-soft">
                    <Image src={s.cover} alt={s.coverAlt[locale]} fill sizes="(min-width:768px) 30vw, 100vw" className="object-cover transition-transform duration-[1.6s] ease-soft group-hover:scale-[1.05]" />
                  </div>
                  <p className="mt-6 text-[0.7rem] uppercase tracking-[0.28em] text-saffron-light">{s.tag[locale]} · <time dateTime={s.date}>{dateFmt.format(new Date(s.date))}</time></p>
                  <h3 className="mt-3 font-display text-2xl leading-snug transition-colors group-hover:text-saffron-light">{s.text[locale].title}</h3>
                  <p className="mt-3 line-clamp-3 text-cream/60">{s.text[locale].excerpt}</p>
                </Link>
              </Rise>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
