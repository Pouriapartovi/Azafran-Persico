"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/lib/site";
import { useLocale } from "./locale-provider";
import { localHref } from "@/lib/i18n/config";
import { extra } from "@/lib/i18n/extra";
import { Logo } from "./logo";
import { CookieSettingsButton } from "./cookie-consent";
import { legal } from "@/lib/i18n/legal";

export function Footer() {
  const { locale, t } = useLocale();
  const x = extra(locale);
  const onHome = usePathname() === `/${locale}`;
  const links = [
    { href: "/menu", label: t.nav.menu },
    { href: "/journal", label: x.nav.journal },
    { href: "/our-story", label: t.nav.story },
    { href: "/eventos", label: x.home.eventsEyebrow },
    { href: "/contact", label: t.nav.contact },
    { href: "/reservations", label: t.footer.reservations },
  ];
  return (
    <footer className="relative z-[1] border-t border-line bg-paper/80 text-ink" aria-labelledby="footer-title">
      <h2 id="footer-title" className="sr-only">{t.footer.title}</h2>
      <div className="container pt-24 md:pt-28">
        <div className="flex flex-col items-center text-center">
          <Logo title={site.name} className="h-auto w-[min(380px,78vw)] text-ink" />
          <p className="mt-10 max-w-2xl font-display text-[clamp(1.6rem,1rem+2vw,2.6rem)] font-light leading-tight">{x.home.tagline}</p>
        </div>
        {onHome ? <div className="pb-16" /> : (<>
        <div className="hairline mt-16" />
        <div className="grid gap-12 py-16 text-center sm:grid-cols-3 sm:text-start">
          <div>
            <h3 className="eyebrow">{t.footer.findUs}</h3>
            <address className="mt-5 not-italic leading-relaxed text-ink">
              {site.address.street}
              <br />
              {site.address.cornerBy[locale] ?? site.address.corner}
              <br />
              {site.address.city}
            </address>
            <a href={site.mapsLink} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block ulink text-sm">
              {t.footer.directions}
            </a>
          </div>
          <div>
            <h3 className="eyebrow">{t.footer.hours}</h3>
            <dl className="mt-5 space-y-3 text-ink">
              <div><dt className="text-sm text-ink-soft">{t.hours.tueSun}</dt><dd className="font-display text-xl" dir="ltr">11:30 – 00:00</dd></div>
              <div><dt className="text-sm text-ink-soft">{t.hours.monday}</dt><dd>{t.hours.closed}</dd></div>
            </dl>
          </div>
          <div>
            <h3 className="eyebrow">{t.footer.talk}</h3>
            <ul className="mt-5 space-y-2 text-ink">
              <li><a href={`tel:${site.phone.tel}`} dir="ltr" className="font-display text-xl transition-colors hover:text-accent">{site.phone.display}</a></li>
              <li><a href={site.phone.whatsapp} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-accent">WhatsApp</a></li>
              <li><a href={site.instagram.url} target="_blank" rel="noopener noreferrer" dir="ltr" className="transition-colors hover:text-accent">{site.instagram.handle}</a></li>
            </ul>
          </div>
        </div>
        </>)}
      </div>
      <div className="border-t border-line">
        <div className="container flex flex-col items-center gap-4 py-8 text-sm text-ink-soft md:flex-row md:justify-between">
          <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-8 gap-y-2">
            {links.map((n) => <Link key={n.href} href={localHref(locale, n.href)} className="transition-colors hover:text-accent">{n.label}</Link>)}
          </nav>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            <Link href={localHref(locale, "/privacy")} className="transition-colors hover:text-accent">{legal[locale].footer.privacy}</Link>
            <Link href={localHref(locale, "/cookies")} className="transition-colors hover:text-accent">{legal[locale].footer.cookies}</Link>
            <CookieSettingsButton label={legal[locale].footer.settings} />
            <p>© {new Date().getFullYear()} {site.name} · Barcelona</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
