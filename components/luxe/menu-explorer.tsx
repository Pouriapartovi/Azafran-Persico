"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Star } from "lucide-react";
import { useLocale } from "../locale-provider";
import { extra } from "@/lib/i18n/extra";
import { fill, localHref } from "@/lib/i18n/config";
import { DISHES, SECTIONS, dishPhoto, price, tr, type Dish } from "@/lib/carta";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

// One photo for each category circle.
const COVER: Record<string, string | undefined> = {
  kebabs: "kubideh", especiales: "soltani", pollo: "pollo-azafran", tapas: "bravas", entrantes: "berenjena",
  ensaladas: "ens-verde-casa", carnes: "solomillo-pimienta", pescados: "tartar-salmon", mariscos: "paella", postres: undefined,
};

function Badge({ kind }: { kind: NonNullable<Dish["badge"]> }) {
  const { locale } = useLocale();
  const c = extra(locale).carta;
  return (
    <span className="inline-flex items-center gap-1.5 bg-white/90 px-3 py-1.5 text-[0.78rem] text-ink backdrop-blur">
      {kind === "top" && <Star className="h-3.5 w-3.5 fill-[#F2C14E] text-[#F2C14E]" aria-hidden="true" />}
      {c[kind]}
    </span>
  );
}

function DishCard({ d, i }: { d: Dish; i: number }) {
  const { locale } = useLocale();
  const c = extra(locale).carta;
  const name = tr(d.name, locale);
  const photo = dishPhoto(d.photo);
  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20, transition: { duration: 0.25 } }}
      transition={{ duration: 0.8, ease: EASE, delay: Math.min(i, 8) * 0.06 }}
      className="w-[78vw] shrink-0 snap-start sm:w-[46vw] md:w-auto"
    >
      <Link href={`${localHref(locale, "/menu")}#${d.id}`} className="group flex h-full flex-col bg-mist">
        <div className="relative aspect-[4/5] overflow-hidden bg-mist-deep">
          {photo ? (
            <Image src={photo} alt={name} fill sizes="(min-width:1024px) 23vw, (min-width:768px) 31vw, 78vw" className="object-cover transition-transform duration-[1.4s] ease-soft group-hover:scale-[1.06]" />
          ) : (
            <div className="flex h-full items-center justify-center p-8 text-center font-display text-3xl font-light text-ink/70">{name}</div>
          )}
          {d.badge && <div className="absolute start-4 top-4"><Badge kind={d.badge} /></div>}
        </div>
        <div className="flex flex-1 flex-col p-6 md:p-7">
          <h3 className="font-display text-[1.55rem] font-light leading-[1.15] text-ink">{name.split(" (")[0]}</h3>
          {d.desc && <p className="mt-3 line-clamp-2 text-[0.98rem] leading-relaxed text-ink-soft">{tr(d.desc, locale)}</p>}
          <div className="mt-auto flex items-center justify-between pt-6">
            <span className="text-[1.15rem] text-ink">{d.options?.ask === "size" ? `${c.from} ` : ""}{price(d.price, locale)}</span>
            {d.persian && <span className="text-[0.8rem] text-ink-soft">◆ {c.persian}</span>}
          </div>
        </div>
      </Link>
    </motion.li>
  );
}

export function MenuExplorer() {
  const { locale } = useLocale();
  const x = extra(locale).home;
  const reduce = useReducedMotion();
  const [active, setActive] = useState(SECTIONS[0].id);
  const dishes = DISHES.filter((d) => d.section === active);

  return (
    <section id="carta" className="scroll-mt-16 py-24 md:py-32" aria-labelledby="carta-title">
      <div className="container">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow mb-3">{x.menuEyebrow}</p>
            <h2 id="carta-title" className="font-display text-[clamp(2.6rem,1.4rem+3.6vw,5rem)] font-light leading-[1]">{x.menuTitle}</h2>
          </div>
          <div className="flex flex-col items-start gap-3 md:items-end md:text-end">
            <p className="max-w-sm text-[1.1rem] text-ink-soft">{x.menuText}</p>
            <Link href={localHref(locale, "/menu")} className="ulink text-[1.05rem]">{x.menuLink}<ArrowUpRight className="h-4 w-4" /></Link>
          </div>
        </div>

        {/* Category circles */}
        <ul className="no-scrollbar -mx-5 mt-14 flex gap-4 overflow-x-auto px-5 pb-6 pt-2 md:mx-0 md:grid md:grid-cols-5 md:gap-x-6 md:gap-y-12 md:overflow-visible md:px-0">
          {SECTIONS.map((s, i) => {
            const on = s.id === active;
            const cover = COVER[s.id];
            const count = DISHES.filter((d) => d.section === s.id).length;
            return (
              <motion.li
                key={s.id}
                className="shrink-0"
                initial={reduce ? false : { opacity: 0, scale: 0.7, rotate: -8 }}
                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.9, ease: EASE, delay: (i % 5) * 0.07 + Math.floor(i / 5) * 0.12 }}
              >
                <button type="button" onClick={() => setActive(s.id)} aria-pressed={on} className="group flex w-[6.75rem] flex-col items-center md:w-full">
                  <motion.span
                    className="relative block aspect-square w-full max-w-[12rem]"
                    animate={reduce ? undefined : { y: [0, -6, 0] }}
                    transition={{ duration: 5 + (i % 3), repeat: Infinity, ease: "easeInOut", delay: i * 0.4 }}
                  >
                    <span
                      className={cn("blob absolute inset-0 overflow-hidden bg-mist transition-[box-shadow,transform] duration-500 ease-soft group-hover:scale-[1.05]", on ? "shadow-[0_0_0_3px_#121212,0_18px_40px_-12px_rgba(0,0,0,0.35)]" : "shadow-[0_14px_30px_-16px_rgba(0,0,0,0.35)]")}
                      style={{ animationDelay: `${-i * 1.3}s` }}
                    >
                      {cover ? (
                        <Image src={`/img/dishes/${cover}.jpg`} alt="" fill sizes="(min-width:768px) 12rem, 7rem" className="object-cover transition-transform duration-700 ease-soft group-hover:scale-110" />
                      ) : (
                        <span className="flex h-full items-center justify-center font-display text-5xl font-light text-ink/30">◆</span>
                      )}
                    </span>
                    <span className={cn("absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap px-3 py-1 text-[0.8rem] md:px-4 md:py-1.5 md:text-[0.95rem] transition-colors duration-300", on ? "bg-ink text-white" : "bg-white text-ink shadow-[0_4px_14px_rgba(0,0,0,0.12)] group-hover:bg-ink group-hover:text-white")}>
                      {tr(s.name, locale).replace(/ especiales de Persia| especials de Pèrsia/, " persas").replace("Persian special kebabs", "Persian kebabs")}
                    </span>
                  </motion.span>
                  <span className="mt-6 text-[0.8rem] text-ink-soft">{fill(x.dishes, { n: count })}</span>
                </button>
              </motion.li>
            );
          })}
        </ul>

        {/* Dishes of the chosen category */}
        <div className="mt-12 flex items-baseline justify-between gap-6 border-b border-line pb-4">
          <AnimatePresence mode="wait">
            <motion.h3 key={active} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.4, ease: EASE }} className="font-display text-[clamp(1.8rem,1.2rem+1.6vw,2.8rem)] font-light">
              {tr(SECTIONS.find((s) => s.id === active)!.name, locale)}
            </motion.h3>
          </AnimatePresence>
          <Link href={`${localHref(locale, "/menu")}#${active}`} className="ulink hidden shrink-0 text-[0.98rem] sm:inline-block">{x.menuLink}</Link>
        </div>
        <motion.ul layout className={`no-scrollbar -mx-5 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 ${dishes.length > 3 ? "lg:grid-cols-4" : ""}`}>
          <AnimatePresence mode="popLayout">
            {dishes.map((d, i) => <DishCard key={d.id} d={d} i={i} />)}
          </AnimatePresence>
        </motion.ul>
      </div>
    </section>
  );
}
