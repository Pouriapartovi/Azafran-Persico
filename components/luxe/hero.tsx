"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Star } from "lucide-react";
import { useLocale } from "../locale-provider";
import { extra } from "@/lib/i18n/extra";
import { fill, localHref } from "@/lib/i18n/config";

const EASE = [0.22, 1, 0.36, 1] as const;

// Full-bleed photo of the restaurant, rating line, big headline, one action.
export function LuxeHero({ rating }: { rating: string }) {
  const { locale } = useLocale();
  const x = extra(locale).home;
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const fade = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const words = x.heroTitle.split(" ");

  return (
    <section ref={ref} className="relative h-[100svh] min-h-[620px] overflow-hidden bg-ink text-white">
      <motion.div className="absolute inset-0" style={reduce ? undefined : { y }}>
        <motion.div
          className="absolute inset-0"
          initial={reduce ? false : { scale: 1.12 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.6, ease: EASE }}
        >
          <Image src="/img/place/exterior.jpg" alt="" fill priority quality={90} sizes="100vw" className="object-cover object-[50%_62%] md:object-[50%_58%]" />
        </motion.div>
      </motion.div>
      <div className="absolute inset-0 bg-black/35" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.55)_0%,rgba(0,0,0,0.2)_30%,rgba(0,0,0,0.3)_60%,rgba(0,0,0,0.7)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_45%_at_50%_52%,rgba(0,0,0,0.35),transparent_75%)]" />

      <motion.div style={reduce ? undefined : { opacity: fade }} className="container relative flex h-full flex-col items-center justify-center pt-24 text-center">
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.5 }}
          className="mb-6 flex items-center gap-2 text-[1.05rem] text-white/90"
        >
          <Star className="h-5 w-5 fill-[#F2C14E] text-[#F2C14E]" aria-hidden="true" />
          {fill(x.rating, { r: rating })}
        </motion.p>
        <h1 className="max-w-[16ch] font-display text-[clamp(2.6rem,1rem+6vw,6.4rem)] font-light leading-[1.02] tracking-[-0.035em]">
          {words.map((w, i) => (
            <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
              <motion.span
                className="inline-block"
                initial={reduce ? false : { y: "105%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1.1, ease: EASE, delay: 0.6 + i * 0.06 }}
              >
                {w}&nbsp;
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE, delay: 1.3 }}
          className="mt-7 max-w-2xl text-[1.15rem] leading-relaxed text-white/90 md:text-[1.3rem]"
        >
          {x.heroSub}
        </motion.p>
        <motion.div initial={reduce ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: EASE, delay: 1.5 }} className="mt-12">
          <Link href={`${localHref(locale, "/")}#carta`} className="inline-flex h-[4.25rem] items-center bg-white px-14 text-[1.2rem] text-ink transition-colors duration-300 hover:bg-white/85">
            {x.heroCta}
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}
