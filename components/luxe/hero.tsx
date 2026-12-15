"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useLocale } from "../locale-provider";
import { extra } from "@/lib/i18n/extra";
import { localHref } from "@/lib/i18n/config";
import { site } from "@/lib/site";
import { Button } from "../ui/button";

const EASE = [0.22, 1, 0.36, 1] as const;

// Opening scene: the real logo on black velvet, framed by three photos that drift apart as you scroll.
export function LuxeHero() {
  const { locale } = useLocale();
  const x = extra(locale).home;
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const left = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);
  const right = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const low = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const words = x.tagline.split(" ");

  const photo = (delay: number) => ({
    initial: reduce ? false : { clipPath: "inset(100% 0 0 0)" },
    animate: { clipPath: "inset(0% 0 0 0)" },
    transition: { duration: 1.6, ease: EASE, delay },
  });

  return (
    <section ref={ref} className="grain relative min-h-[100svh] overflow-hidden bg-noir text-cream" aria-label={site.name}>
      {/* Mobile: one photo, dimmed, behind the logo */}
      <div className="absolute inset-0 md:hidden">
        <Image src="/img/place/terrace-2.jpg" alt="" fill priority sizes="100vw" className="object-cover opacity-45" style={{ objectPosition: "50% 40%" }} />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(18,14,12,0.35)_0%,rgba(18,14,12,0.92)_75%)]" />
      </div>

      {/* Desktop: editorial collage */}
      <motion.div style={reduce ? undefined : { y: left }} className="absolute start-[3vw] top-[14vh] hidden h-[62vh] w-[22vw] md:block">
        <motion.div {...photo(0.2)} className="relative h-full w-full overflow-hidden">
          <Image src="/img/place/terrace-2.jpg" alt="" fill priority sizes="22vw" className="object-cover" />
        </motion.div>
      </motion.div>
      <motion.div style={reduce ? undefined : { y: right }} className="absolute end-[3vw] top-[22vh] hidden h-[48vh] w-[24vw] md:block">
        <motion.div {...photo(0.45)} className="relative h-full w-full overflow-hidden">
          <Image src="/img/place/paella-close.jpg" alt="" fill priority sizes="24vw" className="object-cover" />
        </motion.div>
      </motion.div>
      <motion.div style={reduce ? undefined : { y: low }} className="absolute bottom-[-6vh] end-[30vw] hidden h-[26vh] w-[15vw] md:block">
        <motion.div {...photo(0.7)} className="relative h-full w-full overflow-hidden">
          <Image src="/img/dishes/kubideh.jpg" alt="" fill sizes="15vw" className="object-cover" />
        </motion.div>
      </motion.div>

      <motion.div style={reduce ? undefined : { opacity: fade }} className="relative z-[2] flex min-h-[100svh] flex-col items-center justify-center px-5 pb-20 pt-28 text-center">
        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.94, filter: "blur(10px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 1.8, ease: EASE, delay: 0.1 }}
          className="w-[min(560px,86vw)]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- vector logo */}
          <img src="/img/logo-badge.png" alt={site.name} width={1400} height={571} className="h-auto w-full drop-shadow-[0_30px_60px_rgba(0,0,0,0.55)]" />
        </motion.div>

        <h1 className="mt-10 max-w-3xl font-display text-[clamp(1.5rem,0.9rem+2.4vw,2.9rem)] md:max-w-[44vw] italic leading-[1.15] text-cream">
          {words.map((w, i) => (
            <motion.span
              key={i}
              className="inline-block"
              initial={reduce ? false : { opacity: 0, y: "0.6em" }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: EASE, delay: 0.9 + i * 0.07 }}
            >
              {w}&nbsp;
            </motion.span>
          ))}
        </h1>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE, delay: 1.6 }}
          className="mt-12 flex flex-col items-center gap-3 sm:flex-row"
        >
          <Button asChild size="lg" variant="saffron"><Link href={localHref(locale, "/menu")}>{x.seeMenu}</Link></Button>
          <Button asChild size="lg" variant="light"><Link href={localHref(locale, "/reservations")}>{x.book}</Link></Button>
        </motion.div>
      </motion.div>

      <div className="absolute inset-x-0 bottom-8 z-[2] flex flex-col items-center gap-3 text-[0.68rem] uppercase tracking-[0.4em] text-cream/50" aria-hidden="true">
        {x.scroll}
        <span className="relative h-12 w-px overflow-hidden bg-cream/15">
          <span className="absolute inset-x-0 top-0 h-1/2 animate-[scrollcue_2.4s_ease-in-out_infinite] bg-saffron" />
        </span>
      </div>
    </section>
  );
}
