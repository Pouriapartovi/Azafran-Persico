"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import type Lenis from "lenis";

export type GalleryItem =
  | { kind: "video"; src: string; poster: string }
  | { kind: "img"; src: string; pos?: string };

// Everything we have of the place, videos first. Silent clips, compressed.
export const GALLERY: GalleryItem[] = [
  { kind: "video", src: "/video/interior.mp4", poster: "/video/interior-poster.jpg" },
  { kind: "video", src: "/video/bar.mp4", poster: "/video/bar-poster.jpg" },
  { kind: "video", src: "/video/celebraciones.mp4", poster: "/video/celebraciones-poster.jpg" },
  { kind: "video", src: "/video/comedor.mp4", poster: "/video/comedor-poster.jpg" },
  { kind: "img", src: "/img/place/bar.jpg" },
  { kind: "img", src: "/img/place/interior-1.jpg" },
  { kind: "video", src: "/video/mesas.mp4", poster: "/video/mesas-poster.jpg" },
  { kind: "img", src: "/img/place/interior-2.jpg" },
  { kind: "img", src: "/img/place/interior-3.jpg" },
  { kind: "video", src: "/video/salon.mp4", poster: "/video/salon-poster.jpg" },
  { kind: "img", src: "/img/place/celebracion.jpg" },
  { kind: "img", src: "/img/place/terrace-1.jpg" },
  { kind: "img", src: "/img/place/terrace-2.jpg" },
  { kind: "img", src: "/img/place/terrace-3.jpg" },
  { kind: "img", src: "/img/place/terrace-4.jpg" },
  { kind: "img", src: "/img/place/exterior.jpg" },
];

type Labels = { title: string; close: string; prev: string; next: string };
const lenis = () => (window as unknown as { __lenis?: Lenis }).__lenis;

export function Lightbox({ open, start, onClose, labels }: { open: boolean; start: number; onClose: () => void; labels: Labels }) {
  const [i, setI] = useState(start);
  const [dir, setDir] = useState(1);
  const strip = useRef<HTMLDivElement>(null);
  const n = GALLERY.length;
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  useEffect(() => { if (open) setI(start); }, [open, start]);

  const go = useCallback((d: number) => { setDir(d); setI((v) => (v + d + n) % n); }, [n]);

  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(document.dir === "rtl" ? -1 : 1);
      if (e.key === "ArrowLeft") go(document.dir === "rtl" ? 1 : -1);
    };
    window.addEventListener("keydown", key);
    lenis()?.stop();
    document.documentElement.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", key);
      lenis()?.start();
      document.documentElement.style.overflow = "";
    };
  }, [open, go, onClose]);

  // keep the active thumbnail in view
  useEffect(() => {
    strip.current?.querySelector<HTMLElement>(`[data-i="${i}"]`)?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  }, [i]);

  if (!mounted) return null;
  const item = GALLERY[i];

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={labels.title}
          data-lenis-prevent
          className="fixed inset-0 z-[80] flex flex-col bg-[#140D0B] text-[#FFFDF9]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <div className="flex items-center justify-between px-4 py-3 md:px-8 md:py-5">
            <p className="eyebrow text-[#FFFDF9]/70">{labels.title} <span dir="ltr" className="ms-2 tabular-nums">{i + 1} / {n}</span></p>
            <button onClick={onClose} aria-label={labels.close} className="grid h-11 w-11 place-items-center transition hover:text-[#F2C14E]">
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-2 md:px-20">
            <AnimatePresence initial={false} custom={dir} mode="popLayout">
              <motion.div
                key={i}
                custom={dir}
                className="relative h-full w-full touch-pan-y"
                initial={{ opacity: 0, x: dir * 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: dir * -60 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.6}
                onDragEnd={(_, info) => {
                  const rtl = document.dir === "rtl" ? -1 : 1;
                  if (info.offset.x < -60) go(1 * rtl);
                  else if (info.offset.x > 60) go(-1 * rtl);
                }}
              >
                {item.kind === "video" ? (
                  <video
                    key={item.src}
                    src={item.src}
                    poster={item.poster}
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="pointer-events-none absolute inset-0 h-full w-full object-contain"
                  />
                ) : (
                  <Image src={item.src} alt="" fill sizes="100vw" draggable={false} className="pointer-events-none object-contain" />
                )}
              </motion.div>
            </AnimatePresence>
            <button onClick={() => go(-1)} aria-label={labels.prev} className="absolute start-2 top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center drop-shadow-[0_1px_4px_rgba(0,0,0,0.7)] transition hover:text-[#F2C14E] md:grid md:start-6">
              <ChevronLeft className="h-5 w-5 rtl:-scale-x-100" />
            </button>
            <button onClick={() => go(1)} aria-label={labels.next} className="absolute end-2 top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center drop-shadow-[0_1px_4px_rgba(0,0,0,0.7)] transition hover:text-[#F2C14E] md:grid md:end-6">
              <ChevronRight className="h-5 w-5 rtl:-scale-x-100" />
            </button>
          </div>

          <div ref={strip} className="no-scrollbar flex gap-2 overflow-x-auto px-4 py-4 md:justify-center md:px-8">
            {GALLERY.map((g, k) => (
              <button
                key={k}
                data-i={k}
                onClick={() => { setDir(k > i ? 1 : -1); setI(k); }}
                aria-label={`${k + 1}`}
                className={`relative h-16 w-12 shrink-0 overflow-hidden transition md:h-20 md:w-14 ${k === i ? "opacity-100 outline outline-2 outline-offset-2 outline-[#D2481E]" : "opacity-45 hover:opacity-80"}`}
              >
                <Image src={g.kind === "video" ? g.poster : g.src} alt="" fill sizes="56px" loading="eager" className="object-cover" />
                {g.kind === "video" && <Play className="absolute bottom-1 end-1 h-3 w-3 fill-white text-white" />}
              </button>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
