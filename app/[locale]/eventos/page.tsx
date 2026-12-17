import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Accent } from "@/components/accent";
import { Rise } from "@/components/luxe/sections";
import { alternates, fill, isLocale, localHref } from "@/lib/i18n";
import { eventsText } from "@/lib/i18n/events";
import { DISHES, dishPhoto, tr } from "@/lib/carta";
import { site } from "@/lib/site";

// Dishes that work in the middle of a group table, in this order.
const SHARE = ["soltani", "kubideh", "k-mix", "paella", "cordero", "jamon"];
const PHOTOS = ["/img/place/interior-2.jpg", "/img/place/celebracion.jpg", "/img/place/interior-1.jpg", "/img/place/terrace-4.jpg"];

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  if (!isLocale(params.locale)) return {};
  const e = eventsText(params.locale);
  return {
    title: e.metaTitle,
    description: e.metaDescription,
    alternates: alternates(params.locale, "/eventos"),
    openGraph: { title: e.metaTitle, description: e.metaDescription, images: ["/img/place/celebracion.jpg"] },
  };
}

export default function EventsPage({ params }: { params: { locale: string } }) {
  if (!isLocale(params.locale)) notFound();
  const locale = params.locale;
  const e = eventsText(locale);
  const wa = `${site.phone.whatsapp}?text=${encodeURIComponent(e.message)}`;
  const faq = e.faq.map(([q, a]) => [q, fill(a, { wa: site.phone.whatsappDisplay, phone: site.phone.display })] as const);
  const dishes = SHARE.map((id) => DISHES.find((d) => d.id === id)).filter((d): d is (typeof DISHES)[number] => Boolean(d));

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "FAQPage",
        mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: site.name, item: `${site.url}/${locale}` },
          { "@type": "ListItem", position: 2, name: e.nav, item: `${site.url}/${locale}/eventos` },
        ],
      },
    ],
  };

  return (
    <>
      <PageHero eyebrow={e.eyebrow} title={e.title} image="/img/place/celebracion.jpg" alt={e.heroAlt} position="50% 40%" />

      {/* Intro and the four kinds of event */}
      <section className="container grid gap-12 py-20 md:grid-cols-12 md:py-28">
        <Rise className="md:col-span-6">
          <h2 className="font-display text-[clamp(2rem,1.3rem+2.4vw,3.4rem)] font-light leading-[1.05]"><Accent text={e.introTitle} /></h2>
          <p className="mt-6 text-lg leading-relaxed text-ink-soft">{e.introText}</p>
          <h3 className="eyebrow mb-2 mt-12">{e.occasionsTitle}</h3>
          <ul className="divide-y divide-line border-y border-line">
            {e.occasions.map(([title, text]) => (
              <li key={title} className="flex gap-4 py-5">
                <span className="mt-[0.5rem] h-2 w-2 shrink-0 rotate-45 bg-accent" aria-hidden="true" />
                <span><span className="block font-display text-[1.3rem]">{title}</span><span className="text-[1rem] leading-relaxed text-ink-soft">{text}</span></span>
              </li>
            ))}
          </ul>
        </Rise>
        <Rise delay={0.1} className="grid grid-cols-2 gap-3 self-start md:col-span-5 md:col-start-8 md:gap-4">
          {PHOTOS.map((src, i) => (
            <div key={src} className={`relative overflow-hidden rounded-[14px] bg-mist ${i % 2 ? "mt-8 aspect-[3/4]" : "aspect-[3/4]"}`}>
              <Image src={src} alt="" fill sizes="(min-width:768px) 20vw, 45vw" className="object-cover" />
            </div>
          ))}
        </Rise>
      </section>

      {/* Group offer: 10% off, and dishes or desserts made on request */}
      <section className="container pb-20 md:pb-28">
        <Rise>
          <div className="grid items-center gap-8 bg-saffron p-8 text-[#FFFDF9] md:grid-cols-12 md:p-12">
            <p className="font-display text-[clamp(4.5rem,3rem+6vw,8rem)] font-light leading-none md:col-span-4" dir="ltr">{locale === "fa" ? "۱۰٪" : locale === "fr" ? "10 %" : "10%"}</p>
            <div className="md:col-span-8">
              <p className="eyebrow mb-3 !text-[#FFFDF9]/80">{e.offerBadge}</p>
              <p className="font-display text-[clamp(1.5rem,1.1rem+1.2vw,2.2rem)] font-light leading-snug">{e.offerText.replace(/\*/g, "")}</p>
              <p className="mt-4 text-[1.05rem] leading-relaxed text-[#FFFDF9]/85">{e.customText}</p>
              <a href={wa} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-3 border border-[#FFFDF9]/70 px-5 py-3 text-[1rem] hover:bg-[#FFFDF9]/10">
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                {e.ctaWa}
              </a>
            </div>
          </div>
        </Rise>
      </section>

      {/* Dishes to share */}
      <section className="bg-[#FFFDF9]/70 py-20 md:py-28">
        <div className="container">
          <Rise className="max-w-2xl">
            <p className="eyebrow mb-4">{e.shareEyebrow}</p>
            <h2 className="font-display text-[clamp(2rem,1.3rem+2.4vw,3.4rem)] font-light leading-[1.05]"><Accent text={e.shareTitle} /></h2>
            <p className="mt-5 text-lg leading-relaxed text-ink-soft">{e.shareText}</p>
          </Rise>
          <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 md:gap-x-6">
            {dishes.map((d, i) => (
              <Rise key={d.id} delay={(i % 3) * 0.06}>
                <div>
                  <div className="relative aspect-square overflow-hidden rounded-[14px] bg-[url('/img/wood-real.jpg')] bg-cover">
                    {d.photo && <Image src={dishPhoto(d.photo)!} alt={tr(d.name, locale)} fill sizes="(min-width:768px) 30vw, 46vw" className="object-cover" />}
                  </div>
                  <p className="mt-3 font-display text-[1.1rem] leading-snug md:text-[1.25rem]">{tr(d.name, locale)}</p>
                </div>
              </Rise>
            ))}
          </div>
          <Link href={localHref(locale, "/menu")} className="ulink mt-10 text-[1.05rem]">
            {e.shareLink} <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
          </Link>
        </div>
      </section>

      {/* How it works */}
      <section className="container py-20 md:py-28">
        <Rise><h2 className="font-display text-[clamp(2rem,1.3rem+2.4vw,3.4rem)] font-light leading-[1.05]">{e.howTitle}</h2></Rise>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {e.steps.map(([title, text], i) => (
            <Rise key={title} delay={i * 0.08}>
              <div className="border-t border-line pt-6">
                <span className="font-display text-[2.4rem] font-light leading-none text-accent">{(i + 1).toLocaleString(locale === "fa" ? "fa-IR" : "en")}</span>
                <span className="mt-4 block font-display text-[1.4rem]">{title}</span>
                <span className="mt-2 block text-[1rem] leading-relaxed text-ink-soft">{text}</span>
              </div>
            </Rise>
          ))}
        </div>
      </section>

      {/* Questions */}
      <section className="container pb-20 md:pb-28">
        <div className="grid gap-10 md:grid-cols-12">
          <Rise className="md:col-span-4"><h2 className="font-display text-[clamp(2rem,1.3rem+2.4vw,3.4rem)] font-light leading-[1.05]">{e.faqTitle}</h2></Rise>
          <Rise delay={0.08} className="md:col-span-8">
            <div className="divide-y divide-line border-y border-line">
              {faq.map(([q, a]) => (
                <details key={q} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-[1.25rem] [&::-webkit-details-marker]:hidden">
                    {q}
                    <span className="text-2xl font-light text-accent transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                  </summary>
                  <p className="mt-3 max-w-2xl text-[1.02rem] leading-relaxed text-ink-soft">{a}</p>
                </details>
              ))}
            </div>
          </Rise>
        </div>
      </section>

      {/* Call to action */}
      <section className="container pb-24 md:pb-32">
        <Rise>
          <div className="border border-rose-tint/70 bg-[#FFFDF9]/80 p-8 text-center md:p-14">
            <h2 className="font-display text-[clamp(2.2rem,1.4rem+3vw,4rem)] font-light leading-[1.05]"><Accent text={e.ctaTitle} /></h2>
            <p className="mt-4 text-lg text-ink-soft">{e.ctaText}</p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
              <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 bg-saffron px-6 py-4 text-[1rem] text-[#FFFDF9]">
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                {e.ctaWa} <span dir="ltr" className="opacity-80">{site.phone.whatsappDisplay}</span>
              </a>
              <span className="text-ink-soft">
                {e.ctaCall} <a href={`tel:${site.phone.tel}`} dir="ltr" className="text-ink underline decoration-line underline-offset-4">{site.phone.display}</a>
              </span>
            </div>
          </div>
        </Rise>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
