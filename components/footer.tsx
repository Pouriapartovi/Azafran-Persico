"use client";

import Link from "next/link";
import { site } from "@/lib/site";
import { useLocale } from "./locale-provider";
import { localHref } from "@/lib/i18n/config";
import { extra } from "@/lib/i18n/extra";

export function Footer() {
  const { locale, t } = useLocale();
  const x = extra(locale);
  const links = [
    { href: "/menu", label: t.nav.menu },
    { href: "/journal", label: x.nav.journal },
    { href: "/our-story", label: t.nav.story },
    { href: "/contact", label: t.nav.contact },
    { href: "/reservations", label: t.footer.reservations },
  ];
  return (
    <footer className="grain overflow-hidden bg-noir text-cream" aria-labelledby="footer-title">
      <h2 id="footer-title" className="sr-only">{t.footer.title}</h2>
      <div className="container relative z-[2] pt-24 md:pt-32">
        <div className="flex flex-col items-center text-center">
          {/* eslint-disable-next-line @next/next/no-img-element -- vector logo */}
          <img src="/img/logo-badge.png" alt={site.name} width={1400} height={571} className="h-auto w-[min(420px,80vw)]" />
          <p className="mt-10 max-w-2xl font-display text-[clamp(1.6rem,1rem+2vw,2.6rem)] italic leading-tight text-cream/90">{x.home.tagline}</p>
        </div>
        <div className="hairline mt-20" />
        <div className="grid gap-12 py-16 text-center sm:grid-cols-3 sm:text-start">
          <div>
            <h3 className="eyebrow !text-saffron-light">{t.footer.findUs}</h3>
            <address className="mt-5 not-italic leading-relaxed text-cream/80">
              {site.address.street}
              <br />
              {site.address.corner}
              <br />
              {site.address.city}
            </address>
            <a href={site.mapsLink} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block border-b border-gold-line/50 pb-0.5 text-sm hover:border-saffron hover:text-saffron-light">
              {t.footer.directions}
            </a>
          </div>
          <div>
            <h3 className="eyebrow !text-saffron-light">{t.footer.hours}</h3>
            <dl className="mt-5 space-y-3 text-cream/80">
              <div><dt className="text-sm text-cream/50">{t.hours.tueSun}</dt><dd className="font-display text-xl" dir="ltr">11:30 – 00:00</dd></div>
              <div><dt className="text-sm text-cream/50">{t.hours.monday}</dt><dd>{t.hours.closed}</dd></div>
            </dl>
          </div>
          <div>
            <h3 className="eyebrow !text-saffron-light">{t.footer.talk}</h3>
            <ul className="mt-5 space-y-2 text-cream/80">
              <li><a href={`tel:${site.phone.tel}`} dir="ltr" className="font-display text-xl hover:text-saffron-light">{site.phone.display}</a></li>
              <li><a href={site.phone.whatsapp} target="_blank" rel="noopener noreferrer" className="hover:text-saffron-light">WhatsApp</a></li>
              <li><a href={site.instagram.url} target="_blank" rel="noopener noreferrer" dir="ltr" className="hover:text-saffron-light">{site.instagram.handle}</a></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="relative z-[2] border-t border-gold-line/15">
        <div className="container flex flex-col items-center gap-4 py-8 text-sm text-cream/50 md:flex-row md:justify-between">
          <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-8 gap-y-2">
            {links.map((n) => <Link key={n.href} href={localHref(locale, n.href)} className="hover:text-cream">{n.label}</Link>)}
          </nav>
          <p>© {new Date().getFullYear()} {site.name} · Barcelona</p>
        </div>
      </div>
    </footer>
  );
}
