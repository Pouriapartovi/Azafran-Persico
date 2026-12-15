"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { SHAPES } from "./saffron-shapes";

// A row of small saffron crocuses hanging upside down just under the hero photo.
// Each one holds three red threads. Once the row is on screen the threads come loose one
// at a time, drift down behind the text and fade away as they reach the bottom of the
// screen. Sizes are kept close to real life: a thread is about half as long as the flower.

// 14 flowers on wide screens, every other one on phones. Stem length in px, a slight lean
// and a small size change so the row looks picked, not printed.
const FLOWERS = Array.from({ length: 14 }, (_, i) => ({
  x: 3.5 + i * 7 + (((i * 37) % 5) - 2) * 0.6,
  stem: [8, 22, 4, 16, 28, 10, 2, 20, 12, 26, 6, 18, 14, 24][i],
  lean: [4, -5, 3, -2, 6, -6, 2, -4, 5, -3, 1, -5, 4, -2][i],
  size: [1, 0.86, 1.06, 0.92, 1, 0.84, 1.08, 0.9, 1.02, 0.88, 1.06, 0.94, 0.86, 1][i],
  phone: i % 2 === 0,
}));
const STIGMAS = [-12, 3, 15]; // angles of the three threads hanging out of each flower
// The flower is a cut-out photo of a saffron crocus, hung upside down.
const FLOWER_W = 46;
const FLOWER_H = 64;
const MOUTH = { x: 25, y: 44 }; // where the threads come out, between the petals
const STEM_X = 28.8; // where the photo's own stem sits, so the drawn stem joins it
const REGROW = 7000; // ms before an emptied flower grows new threads
const THREAD_H = 30; // real proportion next to a 64px flower
const THREAD_W = THREAD_H * 0.2;
const EVERY = 800; // ms between one thread coming loose and the next

const rnd = (i: number, s: number) => {
  const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453;
  return x - Math.floor(x);
};

// A fixed layer on <body> for the air the threads fall through, behind the page.
function layer(id: string, z: number) {
  let el = document.getElementById(id);
  if (!el) {
    el = document.createElement("div");
    el.id = id;
    el.setAttribute("aria-hidden", "true");
    el.style.cssText = `position:fixed;inset:0;z-index:${z};pointer-events:none;overflow:hidden`;
    // the thread colour lives here too, so a falling thread keeps it if the page changes
    el.innerHTML = `<svg width="0" height="0" style="position:absolute"><defs><linearGradient id="${id}-g" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#F3D9A0"/><stop offset="0.16" stop-color="#E89A4A"/><stop offset="0.3" stop-color="#B8261A"/><stop offset="0.85" stop-color="#A3170F"/><stop offset="1" stop-color="#D2401E"/></linearGradient></defs></svg>`;
    document.body.appendChild(el);
  }
  return el;
}

function Flower() {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src="/img/crocus-hang.png" alt="" width={FLOWER_W} height={FLOWER_H} className="block select-none" draggable={false} />;
}

export function SaffronFlowers({ className = "absolute inset-x-0 top-0 h-[110px]" }: { className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const dropRef = useRef<((el: HTMLElement, i: number) => void) | null>(null);

  useEffect(() => {
    if (reduce || !box.current) return;
    const root = box.current;
    const air = layer("saffron-air", 0);
    const threads = Array.from(root.querySelectorAll<HTMLElement>("[data-stigma]")).filter((el) => el.offsetParent !== null);
    // A fixed, mixed-up order so it doesn't drop left to right.
    const order = threads.map((el, i) => ({ el, k: rnd(i, 3) })).sort((a, b) => a.k - b.k).map((o) => o.el);
    const timers: number[] = [];
    let started = false;

    const regrow = (el: HTMLElement) => {
      const flower = el.closest<HTMLElement>("[data-flower]");
      if (!flower) return;
      const left = flower.querySelectorAll('[data-stigma]:not([data-dropped="1"])').length;
      if (left > 0) return;
      timers.push(window.setTimeout(() => {
        flower.querySelectorAll<HTMLElement>("[data-stigma]").forEach((s) => { delete s.dataset.dropped; s.style.transition = "opacity 0.8s"; s.style.opacity = "1"; });
      }, REGROW));
    };

    const drop = (el: HTMLElement, i: number) => {
      if (el.dataset.dropped === "1") return;
      const r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return; // only when you can see it happen
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const a = Number(el.dataset.angle) + Number(el.dataset.lean);
      const svg = el.querySelector("svg")!.cloneNode(true) as SVGElement;
      svg.style.transform = ""; // the falling copy carries the whole angle itself
      const t = document.createElement("div");
      t.style.cssText = `position:absolute;left:${cx - THREAD_W / 2}px;top:${cy - THREAD_H / 2}px;width:${THREAD_W}px;height:${THREAD_H}px;transform:rotate(${a}deg)`;
      svg.querySelector("path")!.setAttribute("fill", "url(#saffron-air-g)");
      t.appendChild(svg);
      air.appendChild(t);
      el.style.transition = "none";
      el.style.opacity = "0";
      el.dataset.dropped = "1";
      regrow(el);

      const dy = innerHeight - cy + 10; // down to the bottom of the screen
      const sway = (rnd(i, 5) < 0.5 ? -1 : 1) * (18 + rnd(i, 6) * 30);
      const land = (rnd(i, 8) < 0.5 ? -1 : 1) * (78 + rnd(i, 9) * 24);
      const spin = a + (land - a) * 0.5;
      const anim = t.animate(
        [
          { transform: `translate(0,0) rotate(${a}deg)`, opacity: 1 },
          { transform: `translate(${sway * 0.3}px, 6px) rotate(${a + 10}deg)`, opacity: 1, offset: 0.06 },
          { transform: `translate(${sway}px, ${dy * 0.35}px) rotate(${spin}deg)`, opacity: 1, offset: 0.4 },
          { transform: `translate(${-sway * 0.5}px, ${dy * 0.72}px) rotate(${spin + (land - spin) * 0.6}deg)`, opacity: 1, offset: 0.75 },
          { transform: `translate(${sway * 0.2}px, ${dy}px) rotate(${land}deg)`, opacity: 0 },
        ],
        { duration: Math.min(11000, Math.max(3500, (dy / 80) * 1000)), easing: "cubic-bezier(0.35, 0.05, 0.6, 1)", fill: "forwards" },
      );
      anim.onfinish = () => t.remove();
    };

    dropRef.current = drop;

    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting || started) return;
        started = true;
        order.forEach((el, i) => timers.push(window.setTimeout(() => drop(el, i), 900 + i * EVERY)));
      },
      { threshold: 0.6 },
    );
    io.observe(root);
    return () => {
      dropRef.current = null;
      io.disconnect();
      timers.forEach(clearTimeout);
    };
  }, [reduce]);

  return (
    <div ref={box} className={`pointer-events-none ${className}`} aria-hidden="true">
      <svg width="0" height="0" className="absolute">
        <defs>
          {/* thread colour: pale stem, deep red body, brighter frilled tip */}
          <linearGradient id="saffron-thread" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor="#F3D9A0" />
            <stop offset="0.16" stopColor="#E89A4A" />
            <stop offset="0.3" stopColor="#B8261A" />
            <stop offset="0.85" stopColor="#A3170F" />
            <stop offset="1" stopColor="#D2401E" />
          </linearGradient>
        </defs>
      </svg>
      {FLOWERS.map((f, fi) => (
        <div
          key={fi}
          className={`absolute top-0 ${f.phone ? "" : "hidden md:block"}`}
          style={{ left: `clamp(2px, calc(${f.x}% - ${STEM_X}px), calc(100% - ${FLOWER_W + 2}px))`, transform: `rotate(${f.lean}deg) scale(${f.size})`, transformOrigin: `${STEM_X}px 0` }}
        >
          {/* Tap a flower: it shakes and lets go of its threads straight away. */}
          <div
            data-flower
            className="pointer-events-auto cursor-pointer"
            style={{ transformOrigin: `${STEM_X}px 0` }}
            onClick={(e) => {
              const f = e.currentTarget;
              f.classList.remove("crocus-shake");
              void f.offsetWidth; // restart the shake if tapped again
              f.classList.add("crocus-shake");
              f.querySelectorAll<HTMLElement>('[data-stigma]:not([data-dropped="1"])').forEach((el, k) =>
                window.setTimeout(() => dropRef.current?.(el, fi * 3 + k), 120 + k * 140),
              );
            }}
          >
            <div className="crocus-hang" style={{ transformOrigin: `${STEM_X}px 0`, animationDelay: `${-rnd(fi, 2) * 5}s` }}>
              {/* stem, joined to the photo's own pale stem */}
              <div className="rounded-full bg-gradient-to-b from-[#B7C49A] to-[#CFCDB4]" style={{ marginLeft: STEM_X - 1.5, width: 3, height: f.stem + 4, marginBottom: -4 }} />
              <div className="relative">
                <Flower />
                {/* the three threads hanging out of the cup; these are the ones that drop */}
                {STIGMAS.map((a, si) => (
                  <span
                    key={si}
                    data-stigma
                    data-angle={180 + a}
                    data-lean={f.lean}
                    className="absolute block"
                    style={{ left: MOUTH.x - THREAD_W / 2, top: MOUTH.y, width: THREAD_W, height: THREAD_H, transform: `rotate(${a}deg)`, transformOrigin: "50% 0" }}
                  >
                    <svg width={THREAD_W} height={THREAD_H} viewBox="0 0 20 100" className="block" style={{ transform: "rotate(180deg)" }}>
                      <path d={SHAPES[(fi + si) % SHAPES.length]} fill="url(#saffron-thread)" />
                    </svg>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
