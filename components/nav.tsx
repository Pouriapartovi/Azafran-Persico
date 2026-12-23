"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { site } from "@/lib/site";
import { Logo } from "./logo";
import { LanguageSwitcher } from "./language-switcher";
import { useLocale } from "./locale-provider";
import { localHref } from "@/lib/i18n/config";
import { extra } from "@/lib/i18n/extra";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

// Black info bar on top, then logo, an underlined "Book a table" link and the menu button.
// Clear over the hero photo; turns white once you scroll.
export function Nav() {
  const { locale, t } = useLocale();
  const x = extra(locale);
  const pathname = usePathname();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  // No "Home": the logo does that. Carta and Reservar mesa are already in the header on larger screens,
  // so the menu only lists them where the header hides them.
  const links = [
    { href: "/menu", label: t.nav.menu, only: "md:hidden" },
    { href: "/reservations", label: t.nav.book, only: "sm:hidden" },
    { href: "/eventos", label: x.home.eventsEyebrow },
    { href: "/our-story", label: t.nav.story },
    { href: "/journal", label: x.nav.journal },
    { href: "/contact", label: t.nav.contact },
  ];

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const dark = solid || open; // dark text on white

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        <div className={cn("overflow-hidden bg-ink text-white transition-[height] duration-500 ease-soft", solid ? "h-0" : "h-10")}>
          <p className="container flex h-10 items-center justify-center gap-4 text-[0.82rem] tracking-[-0.005em]">
            <span className="truncate">{x.home.announce}</span>
            <a href={site.phone.whatsapp} target="_blank" rel="noopener noreferrer" className="hidden shrink-0 underline underline-offset-4 transition-colors hover:text-[#F2C14E] sm:inline">{x.home.announceCta}</a>
          </p>
        </div>
        <div className={cn("transition-[background-color,color,box-shadow] duration-500", dark ? "bg-paper/95 text-ink shadow-[0_1px_0_#E6D9C4] backdrop-blur-xl" : "text-white")}>
          <div className={cn("container flex items-center justify-between gap-6 transition-[height] duration-500 ease-soft", solid ? "h-16" : "h-[84px]")}>
            <Link href={localHref(locale, "/")} aria-label={`${site.name}, ${t.nav.home}`} className="shrink-0">
              <Logo className={cn("w-auto transition-[height] duration-500 ease-soft", solid ? "h-10" : "h-14")} />
            </Link>
            <div className="flex items-center gap-5 sm:gap-8">
              {/* Accent: saffron red on the light header, gold over the photo. The page you're on keeps the accent. */}
              {[
                { href: "/menu", label: t.nav.menu, main: false, show: "md:inline-flex" },
                { href: "/reservations", label: t.nav.book, main: true, show: "sm:inline-flex" },
              ].map((l) => {
                const here = pathname?.startsWith(localHref(locale, l.href));
                const accent = dark ? "text-accent" : "text-[#F2C14E]";
                return (
                  <Link key={l.href} href={localHref(locale, l.href)} aria-current={here ? "page" : undefined}
                    className={cn("ulink hidden text-[1.05rem] transition-colors duration-300", l.show, l.main || here ? accent : "", l.main || here ? (dark ? "hover:text-ink" : "hover:text-white") : dark ? "hover:text-accent" : "hover:text-[#F2C14E]")}>
                    {l.label}
                  </Link>
                );
              })}
              <LanguageSwitcher onDark={!dark} />
              <button
                type="button"
                className="flex h-11 w-11 items-center justify-center"
                aria-expanded={open}
                aria-controls="site-menu"
                aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
                onClick={() => setOpen((v) => !v)}
              >
                <span className="relative block h-3.5 w-7">
                  <span className={cn("absolute start-0 top-0 h-[1.5px] w-full bg-current transition-transform duration-500 ease-soft", open && "translate-y-[6px] rotate-45")} />
                  <span className={cn("absolute start-0 top-1/2 h-[1.5px] w-full -translate-y-1/2 bg-current transition-opacity duration-300", open && "opacity-0")} />
                  <span className={cn("absolute bottom-0 start-0 h-[1.5px] w-full bg-current transition-transform duration-500 ease-soft", open && "-translate-y-[6px] -rotate-45")} />
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="site-menu"
            data-lenis-prevent
            className="fixed inset-0 z-40 overflow-y-auto bg-paper text-ink"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: [0.65, 0, 0.35, 1] }}
          >
            <div className="container grid min-h-full gap-12 pb-12 pt-32 md:grid-cols-12 md:pt-40">
              <nav aria-label="Main" className="md:col-span-8">
                <ul>
                  {links.map((item, i) => (
                    <motion.li key={item.href} initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.05, duration: 0.7, ease: EASE }} className={cn("border-b border-line", item.only)}>
                      <Link href={localHref(locale, item.href).replace("/#", "#")} aria-current={pathname?.startsWith(localHref(locale, item.href)) ? "page" : undefined} className="group flex items-center justify-between py-4 transition-colors hover:text-accent aria-[current=page]:text-accent font-display text-[clamp(2.2rem,1.4rem+3vw,4.4rem)] font-light leading-none">
                        {item.label}
                        <span className="text-2xl opacity-0 transition-all duration-500 group-hover:translate-x-1 group-hover:opacity-100 rtl:rotate-180">→</span>
                      </Link>
                    </motion.li>
                  ))}
                </ul>
              </nav>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="space-y-6 text-ink-soft md:col-span-4 md:pt-4">
                <div>
                  <p className="eyebrow mb-2">{t.footer.findUs}</p>
                  <p className="text-ink">{site.address.street}<br />{site.address.cornerBy[locale] ?? site.address.corner}<br />{site.address.city}</p>
                </div>
                <div>
                  <p className="eyebrow mb-2">{t.footer.hours}</p>
                  <p className="text-ink">{x.home.announce}</p>
                </div>
                <div>
                  <p className="eyebrow mb-2">{t.footer.talk}</p>
                  <a href={`tel:${site.phone.tel}`} dir="ltr" className="block text-2xl text-ink">{site.phone.display}</a>
                  <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" dir="ltr" className="ulink mt-2 text-ink">{site.instagram.handle}</a>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
