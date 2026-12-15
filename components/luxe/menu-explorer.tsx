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

// One cut-out plate for each category, sitting on a saffron red or pomegranate pink disc.
const COVER: Record<string, string | undefined> = {
  tapas: "bravas", entrantes: "berenjena", ensaladas: "ens-verde-casa", pollo: "pollo-azafran", carnes: "solomillo-pimienta",
  especiales: "soltani", pescados: "tartar-salmon", mariscos: "paella", postres: undefined,
};
// Round plates sit a little smaller so the coloured disc shows around them; long plates can spill over.
const ROUND = new Set(["bravas", "ens-verde-casa", "pollo-azafran", "soltani", "paella"]);
const DISC = [
  "radial-gradient(circle at 35% 30%, #E0533A 0%, #B8261A 62%, #8E1B12 100%)",
  "radial-gradient(circle at 35% 30%, #F2B7C5 0%, #DB7F97 60%, #C2456A 100%)",
];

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

        {/* Each circle opens the full menu at that section. */}
        <ul className="mt-16 grid grid-cols-3 gap-x-3 gap-y-10 sm:grid-cols-4 sm:gap-x-6 md:grid-cols-5 md:gap-y-14 lg:grid-cols-9 lg:gap-x-4">
          {SECTIONS.map((s, i) => {
            const cover = COVER[s.id];
            const count = DISHES.filter((d) => d.section === s.id).length;
            const disc = DISC[i % 2];
            const round = cover ? ROUND.has(cover) : false;
            return (
              <motion.li
                key={s.id}
                initial={reduce ? false : { opacity: 0, y: 40, scale: 0.8 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.9, ease: EASE, delay: i * 0.06 }}
              >
                <Link href={`${menu}#${s.id}`} className="group flex flex-col items-center text-center">
                  <span className="relative block aspect-square w-full max-w-[9.5rem]">
                    <span className="absolute inset-0 rounded-full transition-transform duration-500 ease-soft group-hover:scale-[1.06]" style={{ background: disc }} />
                    <motion.span
                      className={`absolute block ${round ? "inset-[13%] translate-x-[6%] translate-y-[5%]" : "inset-[-4%]"}`}
                      animate={reduce ? undefined : { y: [0, -5, 0], rotate: [0, 2, 0] }}
                      transition={{ duration: 5 + (i % 3), repeat: Infinity, ease: "easeInOut", delay: i * 0.35 }}
                    >
                      {cover ? (
                        <Image
                          src={`/img/cut/${cover}.webp`}
                          alt=""
                          fill
                          sizes="(min-width:1024px) 9.5rem, 30vw"
                          className="object-contain p-[2%] drop-shadow-[0_14px_14px_rgba(80,10,10,0.28)] transition-transform duration-700 ease-soft group-hover:-rotate-6 group-hover:scale-[1.08]"
                        />
                      ) : (
                        <span className={`flex h-full items-center justify-center font-display text-4xl text-white`}>◆</span>
                      )}
                    </motion.span>
                  </span>
                  <span className="mt-4 text-[0.98rem] leading-tight text-ink transition-colors group-hover:text-accent md:text-[1.05rem]">{tr(s.name, locale)}</span>
                  <span className="mt-1 text-[0.78rem] text-ink-soft">{fill(x.dishes, { n: count })}</span>
                </Link>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
