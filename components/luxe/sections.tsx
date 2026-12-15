"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ArrowUpRight, Expand } from "lucide-react";
import { useLocale } from "../locale-provider";
import { Accent } from "../accent";
import { SaffronScatter } from "./saffron-scatter";
import { Lightbox, GALLERY } from "./gallery";
import { extra } from "@/lib/i18n/extra";
import { localHref } from "@/lib/i18n/config";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Rise({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div className={cn(className)} initial={reduce ? false : { opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "0px 0px -10% 0px" }} transition={{ duration: 1, ease: EASE, delay }}>
      {children}
    </motion.div>
  );
}

/* ---------- Our story, in one sentence that lights up as you read ---------- */
function Word({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.15, 1]);
  const m = word.match(/^([*~])(.+)\1(.*)$/);
  return (
    <motion.span style={{ opacity }}>
      {m ? <><span className={m[1] === "*" ? "text-accent" : "text-rose"}>{m[2]}</span>{m[3]}</> : word}{" "}
    </motion.span>
  );
}
export function Manifesto() {
  const { locale } = useLocale();
  const x = extra(locale).home;
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  // One scroll timeline for the whole block: the title fills in word by word, then the text under it.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 60%"] });
  const words = x.manifesto.split(" ");
  const body = x.manifestoText.split(" ");
  const total = words.length + body.length + 2;
  const at = (i: number): [number, number] => [i / total, (i + 1) / total];
  const linkOpacity = useTransform(scrollYProgress, at(total - 2), [0.15, 1]);
  return (
    <section className="py-10 md:py-14">
      <div className="container">
       <Rise className="relative grid gap-10 overflow-hidden border border-rose-tint/70 bg-[#FFFDF9]/75 p-7 backdrop-blur-[2px] sm:p-10 md:grid-cols-12 md:p-16">
        <span className="absolute start-0 top-0 h-px w-24 bg-accent" aria-hidden="true" />
        <div className="relative md:col-span-3">
          <p className="eyebrow md:pt-4">{x.manifestoEyebrow}</p>
          <SaffronScatter className="pointer-events-none absolute inset-x-0 bottom-0 top-16 hidden md:block" />
        </div>
        <div ref={ref} className="md:col-span-9">
          <p className="font-display text-[clamp(1.8rem,1.1rem+2.4vw,3.4rem)] font-light leading-[1.15]">
            {reduce ? <Accent text={x.manifesto} /> : words.map((w, i) => <Word key={i} word={w} progress={scrollYProgress} range={at(i)} />)}
          </p>
          <p className="mt-10 max-w-2xl text-[1.1rem] leading-relaxed text-ink-soft">
            {reduce ? x.manifestoText : body.map((w, i) => <Word key={i} word={w} progress={scrollYProgress} range={at(words.length + 1 + i)} />)}
          </p>
          <motion.div style={reduce ? undefined : { opacity: linkOpacity }}>
            <Link href={localHref(locale, "/our-story")} className="ulink mt-8 text-[1.05rem]">{x.storyLink}<ArrowUpRight className="h-4 w-4" /></Link>
          </motion.div>
        </div>
       </Rise>
      </div>
    </section>
  );
}

/* ---------- Saffron: a small note with a link to the full story ---------- */
export function SaffronNote() {
  const { locale } = useLocale();
  const x = extra(locale).home;
  return (
    <section className="py-8 md:py-10">
      <Rise className="container">
        <Link href={localHref(locale, "/journal/azafran")} className="group relative grid items-center gap-6 border border-rose-tint/70 bg-rose-soft/70 p-6 backdrop-blur-[2px] sm:grid-cols-[9rem_1fr_auto] sm:p-8 md:gap-10">
          <div className="relative aspect-square w-28 overflow-hidden rounded-[14px] sm:w-36">
            <Image src="/img/saffron-flower.jpg" alt="" fill sizes="144px" className="object-cover transition-transform duration-700 ease-soft group-hover:scale-110" />
          </div>
          <div>
            <p className="eyebrow mb-2">{x.saffronEyebrow}</p>
            <p className="font-display text-[1.6rem] font-light leading-snug"><Accent text={x.saffronTitle} /></p>
            <p className="mt-2 max-w-2xl text-ink-soft">{x.saffronShort}</p>
          </div>
          <span className="ulink self-center text-[1.05rem]">{x.readMore}<ArrowUpRight className="h-4 w-4" /></span>
        </Link>
      </Rise>
    </section>
  );
}

/* ---------- The house: three tall frames, each drifting at its own pace ---------- */
export function House() {
  const { locale } = useLocale();
  const x = extra(locale).home;
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const a = useTransform(scrollYProgress, [0, 1], ["6%", "-6%"]);
  const b = useTransform(scrollYProgress, [0, 1], ["-2%", "4%"]);
  const [open, setOpen] = useState(false);
  const [start, setStart] = useState(0);
  const show = (k: number) => { setStart(k); setOpen(true); };
  // each frame opens the gallery at its own picture
  const frames = [
    { kind: "video" as const, src: "/video/interior.mp4", poster: "/video/interior-poster.jpg", label: x.houseLabels[0], y: a, at: 0 },
    { kind: "video" as const, src: "/video/bar.mp4", poster: "/video/bar-poster.jpg", label: x.houseLabels[1], y: b, at: 1 },
    { kind: "img" as const, src: "/img/place/terrace-4.jpg", pos: "50% 60%", label: x.houseLabels[2], y: a, at: 2 },
  ];
  return (
    <section className="py-12 md:py-16">
      <div className="container">
        <div className="mb-10 grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="eyebrow mb-3">{x.houseEyebrow}</p>
            <h2 className="font-display text-[clamp(2.2rem,1.3rem+2.8vw,4.2rem)] font-light leading-[1.03]"><Accent text={x.houseTitle} /></h2>
          </div>
          <p className="text-[1.1rem] leading-relaxed text-ink-soft md:col-span-4 md:col-start-9">{x.houseText}</p>
        </div>
        <div ref={ref} className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0">
          {frames.map((f, i) => (
            <motion.figure key={i} style={reduce ? undefined : { y: f.y }} className="w-[72vw] shrink-0 snap-start md:w-auto">
              <Rise delay={i * 0.12}>
                <button type="button" onClick={() => show(f.at)} aria-label={`${x.gallery.title}: ${f.label}`} className="group relative block aspect-[3/4] w-full overflow-hidden bg-mist">
                  {f.kind === "video" ? (
                    <video className="absolute inset-0 h-full w-full object-cover" src={f.src} poster={f.poster} autoPlay muted loop playsInline preload="metadata" aria-hidden="true" />
                  ) : (
                    <Image src={f.src} alt="" fill sizes="(min-width:768px) 31vw, 72vw" className="object-cover transition duration-700 group-hover:scale-[1.04]" style={{ objectPosition: f.pos }} />
                  )}
                  <span className="absolute bottom-3 end-3 grid h-10 w-10 place-items-center bg-[#FFFDF9]/90 text-ink opacity-90 transition group-hover:bg-saffron group-hover:text-[#FFFDF9]" aria-hidden="true">
                    <Expand className="h-4 w-4" />
                  </span>
                </button>
                <figcaption className="mt-4 text-[0.95rem] text-ink-soft">{f.label}</figcaption>
              </Rise>
            </motion.figure>
          ))}
        </div>
        <div className="mt-10 flex justify-center md:mt-14">
          <button type="button" onClick={() => show(0)} className="group inline-flex items-center gap-4 bg-saffron px-7 py-4 text-[1rem] text-[#FFFDF9] transition">
            <span className="flex -space-x-2 rtl:space-x-reverse" aria-hidden="true">
              {GALLERY.slice(3, 6).map((g, k) => (
                <span key={k} className="relative h-8 w-8 overflow-hidden rounded-full border-2 border-[#FFFDF9]">
                  <Image src={g.kind === "video" ? g.poster : g.src} alt="" fill sizes="32px" className="object-cover" />
                </span>
              ))}
            </span>
            {x.gallery.cta}
            <span className="tabular-nums opacity-75" dir="ltr">({GALLERY.length})</span>
            <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100" />
          </button>
        </div>
      </div>
      <Lightbox open={open} start={start} onClose={() => setOpen(false)} labels={x.gallery} />
    </section>
  );
}

// Parties, celebrations and company events: two photos and a WhatsApp CTA.
export function Events() {
  const { locale } = useLocale();
  const x = extra(locale).home;
  const wa = `${site.phone.whatsapp}?text=${encodeURIComponent(x.eventsMessage)}`;
  return (
    <section id="eventos" className="scroll-mt-20 py-12 md:py-16">
      <div className="container">
        <div className="grid gap-8 md:grid-cols-12 md:items-center md:gap-10">
          <Rise className="relative md:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[18px] bg-mist">
              <Image src="/img/place/celebracion.jpg" alt="" fill sizes="(min-width:768px) 48vw, 92vw" className="object-cover" style={{ objectPosition: "50% 40%" }} />
            </div>
            <div className="absolute -bottom-8 left-3 w-[34%] overflow-hidden rounded-[14px] border-4 border-[#FFFDF9] shadow-xl md:-left-6 md:w-[36%]">
              <div className="relative aspect-[4/5] bg-mist">
                <video className="absolute inset-0 h-full w-full object-cover" src="/video/celebracion.mp4" poster="/video/celebracion-poster.jpg" autoPlay muted loop playsInline preload="metadata" aria-hidden="true" />
              </div>
            </div>
          </Rise>
          <Rise delay={0.1} className="md:col-span-6">
            <div className="border border-rose-tint/70 bg-[#FFFDF9]/75 p-6 md:p-10">
              <p className="eyebrow mb-3">{x.eventsEyebrow}</p>
              <h2 className="font-display text-[clamp(2rem,1.3rem+2.4vw,3.6rem)] font-light leading-[1.05]"><Accent text={x.eventsTitle} /></h2>
              <p className="mt-5 text-[1.05rem] leading-relaxed text-ink-soft">{x.eventsText}</p>
              <ul className="mt-7 divide-y divide-line border-y border-line">
                {x.eventsItems.map(([title, text]) => (
                  <li key={title} className="flex gap-4 py-4">
                    <span className="mt-[0.45rem] h-2 w-2 shrink-0 rotate-45 bg-accent" aria-hidden="true" />
                    <span><span className="block font-display text-[1.2rem]">{title}</span><span className="text-[0.95rem] text-ink-soft">{text}</span></span>
                  </li>
                ))}
              </ul>
              <a href={wa} target="_blank" rel="noopener noreferrer" className="ulink mt-7 text-[1.05rem]">
                {x.eventsCta} <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
              </a>
            </div>
          </Rise>
        </div>
      </div>
    </section>
  );
}
