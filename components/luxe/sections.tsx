"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useLocale } from "../locale-provider";
import { extra } from "@/lib/i18n/extra";
import { localHref } from "@/lib/i18n/config";
import { DISHES, SECTIONS, dishPhoto, price, tr } from "@/lib/carta";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;
const useIso = typeof window === "undefined" ? useEffect : useLayoutEffect;

/* ---------- Ribbon of dish names ---------- */
export function Ribbon() {
  const { locale } = useLocale();
  const names = ["soltani", "kubideh", "p-az", "paella", "cordero", "berenjena", "chuleton", "olivie"].map((id) => tr(DISHES.find((d) => d.id === id)!.name, locale).split(" (")[0].split(",")[0]);
  const row = (hidden?: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {names.map((n) => (
        <li key={n} className="flex items-center whitespace-nowrap px-8 font-display text-[clamp(1.4rem,1rem+1.4vw,2.4rem)] italic text-cream/85">
          {n}<span className="ms-16 text-base not-italic text-saffron">◆</span>
        </li>
      ))}
    </ul>
  );
  return (
    <div className="overflow-hidden border-y border-gold-line/20 bg-noir-soft py-7" dir="ltr">
      <div className="flex w-max animate-marquee">{row()}{row(true)}</div>
    </div>
  );
}

/* ---------- Words that light up as you read ---------- */
function Word({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return <motion.span style={{ opacity }} className="inline">{word} </motion.span>;
}
export function Manifesto() {
  const { locale } = useLocale();
  const x = extra(locale).home;
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
  const words = x.manifesto.split(" ");
  return (
    <section className="paper relative py-28 md:py-44">
      <div className="container max-w-5xl">
        <p className="eyebrow mb-10 text-center">{x.manifestoEyebrow}</p>
        <p ref={ref} className="text-center font-display text-[clamp(1.9rem,1rem+3.2vw,4.1rem)] leading-[1.12] text-ink">
          {reduce ? x.manifesto : words.map((w, i) => <Word key={i} word={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />)}
        </p>
        <div className="mx-auto mt-14 flex max-w-xl flex-col items-center gap-8 text-center">
          <span className="text-saffron" aria-hidden="true">◆</span>
          <p className="text-lg leading-relaxed text-ink-soft">{x.manifestoText}</p>
        </div>
      </div>
    </section>
  );
}

/* ---------- Signature dishes: a horizontal gallery pinned while you scroll ---------- */
const SIGNATURES = ["soltani", "kubideh", "p-az", "paella", "cordero", "berenjena", "chuleton"];

function SignatureCard({ id, i }: { id: string; i: number }) {
  const { locale } = useLocale();
  const x = extra(locale);
  const d = DISHES.find((v) => v.id === id)!;
  const name = tr(d.name, locale);
  return (
    <Link href={`${localHref(locale, "/menu")}#${d.id}`} className="group relative block w-[78vw] shrink-0 snap-start sm:w-[46vw] md:w-[30vw] lg:w-[24vw]">
      <div className="relative aspect-[4/5] overflow-hidden bg-noir-soft">
        <Image src={dishPhoto(d.photo)!} alt={name} fill sizes="(min-width:1024px) 24vw, (min-width:768px) 30vw, 78vw" className="object-cover transition-transform duration-[1.6s] ease-soft group-hover:scale-[1.06]" />
        <div className="absolute inset-0 bg-gradient-to-t from-noir/70 via-transparent to-transparent" />
        <span className="absolute start-5 top-5 font-display text-sm text-cream/80" dir="ltr">{String(i + 1).padStart(2, "0")}</span>
        {d.badge && <span className="absolute end-4 top-4 bg-saffron px-3 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-noir">{x.carta[d.badge]}</span>}
      </div>
      <div className="mt-5 flex items-start justify-between gap-4">
        <h3 className="font-display text-[1.35rem] leading-snug text-cream">
          {d.persian && <span className="me-2 text-sm text-saffron" aria-label={x.carta.persian}>◆</span>}
          {name.split(" (")[0]}
        </h3>
        <p className="shrink-0 pt-1 font-display text-lg text-saffron-light">{price(d.price, locale)}</p>
      </div>
      <p className="mt-2 line-clamp-2 text-sm text-cream/55">{tr(d.desc, locale)}</p>
    </Link>
  );
}

export function Signatures() {
  const { locale } = useLocale();
  const x = extra(locale).home;
  const outer = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [dist, setDist] = useState(0);
  const [pin, setPin] = useState(false);
  const reduce = useReducedMotion();
  const rtl = locale === "fa";

  useIso(() => {
    const measure = () => {
      const wide = window.matchMedia("(min-width: 768px)").matches && !reduce;
      setPin(wide);
      if (track.current) setDist(Math.max(0, track.current.scrollWidth - window.innerWidth));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (track.current) ro.observe(track.current);
    window.addEventListener("resize", measure);
    return () => { ro.disconnect(); window.removeEventListener("resize", measure); };
  }, [reduce]);

  const { scrollYProgress } = useScroll({ target: outer, offset: ["start start", "end end"] });
  const tx = useTransform(scrollYProgress, [0, 1], [0, rtl ? dist : -dist]);
  const bar = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  const heading = (
    <div className="container flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <div>
        <p className="eyebrow mb-5">{x.signaturesEyebrow}</p>
        <h2 className="max-w-2xl font-display text-[clamp(2.2rem,1.2rem+3vw,4.4rem)] leading-[1.02] text-cream">{x.signaturesTitle}</h2>
      </div>
      <Link href={localHref(locale, "/menu")} className="group inline-flex items-center gap-2 self-start text-[0.78rem] font-medium uppercase tracking-[0.24em] text-saffron-light md:self-end">
        {x.signaturesCta}
        <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </Link>
    </div>
  );

  const cards = SIGNATURES.map((id, i) => <SignatureCard key={id} id={id} i={i} />);

  if (!pin) {
    return (
      <section className="on-dark grain bg-noir py-24">
        <div className="relative z-[2]">
          {heading}
          <div className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 md:px-8">{cards}</div>
        </div>
      </section>
    );
  }

  return (
    <section ref={outer} className="on-dark grain relative bg-noir" style={{ height: `calc(100vh + ${dist}px)` }}>
      <div className="sticky top-0 z-[2] flex h-screen flex-col justify-center overflow-hidden">
        {heading}
        <motion.div ref={track} style={{ x: tx }} className="mt-14 flex w-max gap-8 px-[max(2rem,calc((100vw-1440px)/2+3rem))]">
          {cards}
        </motion.div>
        <div className="container mt-12">
          <div className="h-px w-full bg-cream/10"><motion.div style={{ width: bar }} className="h-px bg-saffron" /></div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Saffron ---------- */
function Thread({ d, delay }: { d: string; delay: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.path
      d={d} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"
      initial={reduce ? false : { pathLength: 0, opacity: 0 }}
      whileInView={{ pathLength: 1, opacity: 1 }}
      viewport={{ once: true, margin: "-20%" }}
      transition={{ duration: 2.4, ease: EASE, delay }}
    />
  );
}
export function Saffron({ storyHref }: { storyHref: string }) {
  const { locale } = useLocale();
  const x = extra(locale).home;
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1.15, 1]);
  return (
    <section className="on-dark grain relative overflow-hidden bg-pomegranate-deep py-28 text-cream md:py-40">
      <div className="pointer-events-none absolute -end-40 -top-40 h-[520px] w-[520px] rounded-full bg-saffron/20 blur-[120px]" aria-hidden="true" />
      <div className="container relative z-[2] grid items-center gap-16 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <svg viewBox="0 0 120 160" className="mb-10 h-28 w-auto text-saffron" aria-hidden="true">
            <Thread d="M60 155 C 58 110, 40 80, 22 18" delay={0} />
            <Thread d="M60 155 C 60 105, 62 70, 60 8" delay={0.25} />
            <Thread d="M60 155 C 64 110, 82 80, 98 18" delay={0.5} />
          </svg>
          <p className="eyebrow mb-6">{x.saffronEyebrow}</p>
          <h2 className="font-display text-[clamp(2.2rem,1.2rem+3vw,4.2rem)] leading-[1.04]">{x.saffronTitle}</h2>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-cream/75">{x.saffronText}</p>
          <dl className="mt-12 grid grid-cols-3 gap-6 border-t border-gold-line/25 pt-8">
            {x.saffronFacts.map(([n, l]) => (
              <div key={l}>
                <dt className="sr-only">{l}</dt>
                <dd>
                  <span className="foil block font-display text-[clamp(2rem,1.4rem+2vw,3.4rem)] leading-none" dir="ltr">{n}</span>
                  <span className="mt-3 block text-sm text-cream/60">{l}</span>
                </dd>
              </div>
            ))}
          </dl>
          <Link href={storyHref} className="group mt-12 inline-flex items-center gap-2 text-[0.78rem] font-medium uppercase tracking-[0.24em] text-saffron-light">
            {x.saffronCta}
            <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>
        <div ref={ref} className="relative lg:col-span-6">
          <div className="relative aspect-[4/5] overflow-hidden">
            <motion.div style={reduce ? undefined : { scale }} className="absolute inset-0">
              <Image src="/img/dishes/pollo-azafran.jpg" alt={tr(DISHES.find((d) => d.id === "p-az")!.name, locale)} fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
            </motion.div>
          </div>
          <div className="absolute -bottom-8 -start-6 hidden w-44 border border-gold-line/40 bg-noir/90 p-5 backdrop-blur md:block">
            <p className="font-display text-sm italic text-saffron-light">Crocus sativus</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- The dining room ---------- */
export function House() {
  const { locale } = useLocale();
  const x = extra(locale).home;
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const a = useTransform(scrollYProgress, [0, 1], ["8%", "-8%"]);
  const b = useTransform(scrollYProgress, [0, 1], ["-4%", "12%"]);
  return (
    <section className="paper overflow-hidden py-28 md:py-40">
      <div ref={ref} className="container grid items-center gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="eyebrow mb-6">{x.houseEyebrow}</p>
          <h2 className="font-display text-[clamp(2rem,1.2rem+2.4vw,3.6rem)] leading-[1.05] text-ink">{x.houseTitle}</h2>
          <p className="mt-8 text-lg leading-relaxed text-ink-soft">{x.houseText}</p>
        </div>
        <div className="grid grid-cols-12 gap-4 lg:col-span-8">
          <motion.div style={reduce ? undefined : { y: a }} className="col-span-6 md:col-span-5">
            <div className="relative aspect-[9/16] overflow-hidden bg-cream-deep">
              <video className="absolute inset-0 h-full w-full object-cover" src="/video/interior.mp4" poster="/video/interior-poster.jpg" autoPlay muted loop playsInline preload="metadata" aria-hidden="true" />
            </div>
          </motion.div>
          <div className="col-span-6 flex flex-col gap-4 md:col-span-7">
            <motion.div style={reduce ? undefined : { y: b }} className="relative aspect-[4/3] overflow-hidden bg-cream-deep">
              <Image src="/img/place/interior-2.jpg" alt="" fill sizes="(min-width:1024px) 35vw, 50vw" className="object-cover" />
            </motion.div>
            <div className="relative aspect-[3/4] overflow-hidden bg-cream-deep md:aspect-[4/3]">
              <Image src="/img/place/interior-3.jpg" alt="" fill sizes="(min-width:1024px) 35vw, 50vw" className="object-cover" style={{ objectPosition: "50% 60%" }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Simple reveal ---------- */
export function Rise({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div className={cn(className)} initial={reduce ? false : { opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "0px 0px -10% 0px" }} transition={{ duration: 1.1, ease: EASE, delay }}>
      {children}
    </motion.div>
  );
}

export const sectionName = (id: string, locale: Parameters<typeof tr>[1]) => tr(SECTIONS.find((s) => s.id === id)?.name, locale);
