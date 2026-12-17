import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { ReservationForm } from "@/components/reservation-form";
import { alternates, getDictionary, isLocale } from "@/lib/i18n";
import { site } from "@/lib/site";
import { extra } from "@/lib/i18n/extra";
import { MessageCircle } from "lucide-react";

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  if (!isLocale(params.locale)) return {};
  const t = getDictionary(params.locale);
  return { title: t.meta.reservations, description: t.meta.reservationsDescription, alternates: alternates(params.locale, "/reservations") };
}

export default function ReservationsPage({ params }: { params: { locale: string } }) {
  if (!isLocale(params.locale)) notFound();
  const t = getDictionary(params.locale);
  const r = t.reservationsPage;
  const b = extra(params.locale).book;
  return (
    <>
      <PageHero eyebrow={r.eyebrow} title={r.title} image="/images/bg-kubideh-2.jpg" alt={r.heroAlt} position="50% 70%" />
      <section className="container grid gap-16 py-20 md:grid-cols-12 md:py-32">
        <Reveal className="md:col-span-4">
          <p className="eyebrow mb-5">{r.goodToKnow}</p>
          <ul className="space-y-6 text-lg text-ink-soft">
            <li><span className="block font-display text-2xl text-ink">{t.hours.tueSun}</span>{t.hours.time}. {t.hours.monday}: {t.hours.closed}.</li>
            <li><span className="block font-display text-2xl text-ink">{r.groupsTitle}</span>{r.groupsText}</li>
            <li>
              <span className="block font-display text-2xl text-ink">{r.sameDayTitle}</span>
              {r.sameDayCall} <a className="text-ink underline decoration-line underline-offset-4" dir="ltr" href={`tel:${site.phone.tel}`}>{site.phone.display}</a> {r.sameDayOr}{" "}
              <a className="text-ink underline decoration-line underline-offset-4" href={site.phone.whatsapp} target="_blank" rel="noopener noreferrer">{r.whatsapp}</a>.
            </li>
          </ul>
        </Reveal>
        <Reveal className="md:col-span-7 md:col-start-6" delay={0.1}>
          <div className="border border-rose-tint/70 bg-[#FFFDF9]/80 p-6 md:p-8">
            <h2 className="font-display text-[clamp(1.7rem,1.2rem+1.4vw,2.4rem)] font-light leading-tight text-ink">{b.waTitle}</h2>
            <p className="mt-2 text-[1.05rem] text-ink-soft">{b.waText}</p>
            <a
              href={`${site.phone.whatsapp}?text=${encodeURIComponent(b.waHello)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-3 bg-saffron px-6 py-4 text-[1rem] text-[#FFFDF9]"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              {b.waCta} <span dir="ltr" className="opacity-80">{site.phone.whatsappDisplay}</span>
            </a>
          </div>
          <div className="my-10 flex items-center gap-4 text-ink-soft" aria-hidden="true">
            <span className="h-px flex-1 bg-line" />
            <span className="eyebrow">{b.orForm}</span>
            <span className="h-px flex-1 bg-line" />
          </div>
          <ReservationForm />
        </Reveal>
      </section>
    </>
  );
}
