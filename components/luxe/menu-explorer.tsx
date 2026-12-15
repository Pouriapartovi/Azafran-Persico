"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useLocale } from "../locale-provider";
import { Accent } from "../accent";
import { extra } from "@/lib/i18n/extra";
import { fill, localHref } from "@/lib/i18n/config";
import { DISHES, SECTIONS, tr } from "@/lib/carta";

const EASE = [0.22, 1, 0.36, 1] as const;

// One cut-out plate for each category, set on a dark wood table inside a rounded square.
const COVER: Record<string, string | undefined> = {
  tapas: "bravas", entrantes: "berenjena", ensaladas: "ens-verde-casa", pollo: "pollo-azafran", carnes: "solomillo-fries",
  especiales: "soltani", pescados: "tartar-salmon", mariscos: "paella", postres: undefined,
};
// Long plates can use more of the square than round ones.
const WIDE = new Set(["berenjena", "solomillo-fries", "tartar-salmon"]);

export function MenuExplorer() {
  const { locale } = useLocale();
  const x = extra(locale).home;
  const reduce = useReducedMotion();
  const menu = localHref(locale, "/menu");

  return (
    <section id="carta" className="scroll-mt-16 py-24 md:py-32" aria-labelledby="carta-title">
      <div className="container">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow mb-3">{x.menuEyebrow}</p>
            <h2 id="carta-title" className="font-display text-[clamp(2.6rem,1.4rem+3.6vw,5rem)] font-light leading-[1]"><Accent text={x.menuTitle} /></h2>
          </div>
          <div className="flex flex-col items-start gap-3 md:items-end md:text-end">
            <p className="max-w-sm text-[1.1rem] text-ink-soft">{x.menuText}</p>
            <Link href={menu} className="ulink text-[1.05rem]">{x.menuLink}<ArrowUpRight className="h-4 w-4" /></Link>
          </div>
        </div>

        {/* Each tile opens the full menu at that section. */}
        <ul className="mt-14 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:mt-16 md:grid-cols-3 md:gap-x-8 md:gap-y-14">
          {SECTIONS.map((s, i) => {
            const cover = COVER[s.id];
            const count = DISHES.filter((d) => d.section === s.id).length;
            return (
              <motion.li
                key={s.id}
                initial={reduce ? false : { opacity: 0, y: 48 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 1, ease: EASE, delay: (i % 3) * 0.1 }}
              >
                <Link href={`${menu}#${s.id}`} className="group block text-center">
                  <span
                    className="relative block aspect-square overflow-hidden rounded-[18px] bg-[#2a2a2c] bg-cover bg-center ring-1 ring-black/10 shadow-[0_18px_40px_-22px_rgba(0,0,0,0.6)] transition-[box-shadow] duration-500 group-hover:ring-2 group-hover:ring-paper-edge group-focus-visible:ring-2 group-focus-visible:ring-paper-edge md:rounded-[22px]"
                    style={{ backgroundImage: "url(/img/wood-dark.jpg)" }}
                  >
                    {cover ? (
                      <span className={`absolute ${cover && WIDE.has(cover) ? "inset-[5%]" : "inset-[9%]"}`}>
                        <Image
                          src={`/img/cut/${cover}.webp`}
                          alt=""
                          fill
                          sizes="(min-width:768px) 30vw, 46vw"
                          className="object-contain [filter:drop-shadow(0_3px_3px_rgba(0,0,0,0.65))_drop-shadow(0_16px_18px_rgba(0,0,0,0.55))_drop-shadow(0_30px_40px_rgba(0,0,0,0.35))] transition-transform duration-[1.2s] ease-soft group-hover:-rotate-3 group-hover:scale-[1.06]"
                        />
                      </span>
                    ) : (
                      <span className="flex h-full items-center justify-center font-display text-5xl text-white/70">◆</span>
                    )}
                  </span>
                  <span className="mt-5 block text-[0.85rem] font-medium uppercase tracking-[0.14em] text-ink transition-colors group-hover:text-accent md:text-[1.05rem]">{tr(s.name, locale)}</span>
                  <span className="mt-1 block text-[0.8rem] text-ink-soft">{fill(x.dishes, { n: count })}</span>
                </Link>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
