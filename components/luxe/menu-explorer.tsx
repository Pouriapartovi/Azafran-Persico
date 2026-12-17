"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { useLocale } from "../locale-provider";
import { Accent } from "../accent";
import { SaffronFlowers } from "./saffron-flowers";
import { extra } from "@/lib/i18n/extra";
import { fill, localHref } from "@/lib/i18n/config";
import { DISHES, SECTIONS, tr } from "@/lib/carta";

const EASE = [0.22, 1, 0.36, 1] as const;

// One real photo for each category, on its own wooden table.
const COVER: Record<string, string | undefined> = {
  tapas: "/img/dishes/bravas-cover.jpg", entrantes: "/img/dishes/olivie-cover.jpg", ensaladas: "/img/dishes/ens-pollo-mozz-cover.jpg",
  pollo: "/img/dishes/pollo-azafran-cover.jpg", carnes: "/img/dishes/chuleton-top-cover.jpg", especiales: "/img/dishes/soltani-cover.jpg",
  pescados: "/img/dishes/pescado-dia-cover.jpg", mariscos: "/img/dishes/paella-cover.jpg", postres: undefined,
};

export function MenuExplorer() {
  const { locale } = useLocale();
  const x = extra(locale).home;
  const reduce = useReducedMotion();
  const menu = localHref(locale, "/menu");

  return (
    <section id="carta" className="relative scroll-mt-16 pb-12 pt-32 md:pb-16 md:pt-36" aria-labelledby="carta-title">
      <SaffronFlowers />
      <div className="container">
        <div>
          <p className="eyebrow mb-3">{x.menuEyebrow}</p>
          <h2 id="carta-title" className="font-display text-[clamp(2.6rem,1.4rem+3.6vw,5rem)] font-light leading-[1]"><Accent text={x.menuTitle} /></h2>
          <p className="mt-5 max-w-2xl text-[1.1rem] leading-relaxed text-ink-soft">{x.menuText}</p>
        </div>

        {/* Each tile opens the full menu at that section. */}
        <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:mt-12 md:grid-cols-3 md:gap-x-8 md:gap-y-14">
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
                    className="relative block aspect-square overflow-hidden rounded-[18px] bg-[#5a3320] bg-cover bg-center ring-1 ring-black/10 shadow-[0_18px_40px_-22px_rgba(0,0,0,0.6)] transition-[box-shadow] duration-500 group-hover:ring-2 group-hover:ring-paper-edge group-focus-visible:ring-2 group-focus-visible:ring-paper-edge md:rounded-[22px]"
                    style={{ backgroundImage: "url(/img/wood-real.jpg)" }}
                  >
                    {cover ? (
                      <Image
                        src={cover}
                        alt=""
                        fill
                        sizes="(min-width:768px) 30vw, 46vw"
                        className="object-cover transition-transform duration-[1.2s] ease-soft group-hover:scale-[1.06]"
                      />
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
