"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { SHAPES } from "./saffron-shapes";

// A row of small saffron crocuses hanging upside down just under the hero photo.
// Each one holds three red threads. Once the row is on screen the threads come loose one
// at a time, drift down behind the text and come to rest on the bottom edge of the screen,
// where they stay as a thin line. Sizes are kept close to real life: a thread is about
// half as long as the flower.

// x in %, stem length in px, a slight lean, and whether it shows on phones too.
const FLOWERS = [
  { x: 7, stem: 10, lean: 4, phone: true },
  { x: 15, stem: 24, lean: -5, phone: false },
  { x: 27, stem: 6, lean: 3, phone: true },
  { x: 41, stem: 18, lean: -3, phone: false },
  { x: 53, stem: 4, lean: 6, phone: true },
  { x: 66, stem: 20, lean: -6, phone: false },
  { x: 77, stem: 8, lean: 2, phone: true },
  { x: 89, stem: 16, lean: -4, phone: false },
  { x: 93, stem: 2, lean: 5, phone: true },
];
const STIGMAS = [-16, 2, 18]; // angles of the three threads hanging out of each flower
const FLOWER_W = 40;
const FLOWER_H = 64;
const THREAD_H = 30; // real proportion next to a 64px flower
const THREAD_W = THREAD_H * 0.2;
const EVERY = 1100; // ms between one thread coming loose and the next
const MAX_PILE = 60;

const rnd = (i: number, s: number) => {
  const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453;
  return x - Math.floor(x);
};

// Fixed layers on <body>: the air the threads fall through (behind the page) and the pile
// on the bottom edge (in front, but only a few pixels tall). They outlive page changes,
// so the pile stays while someone moves around the site.
function layer(id: string, z: number) {
  let el = document.getElementById(id);
  if (!el) {
    el = document.createElement("div");
    el.id = id;
    el.setAttribute("aria-hidden", "true");
    el.style.cssText = `position:fixed;inset:0;z-index:${z};pointer-events:none;overflow:hidden`;
    // the thread colour lives here too, so landed threads keep it on every page
    el.innerHTML = `<svg width="0" height="0" style="position:absolute"><defs><linearGradient id="${id}-g" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#F3D9A0"/><stop offset="0.16" stop-color="#E89A4A"/><stop offset="0.3" stop-color="#B8261A"/><stop offset="0.85" stop-color="#A3170F"/><stop offset="1" stop-color="#D2401E"/></linearGradient></defs></svg>`;
    document.body.appendChild(el);
  }
  return el;
}

function Flower() {
  // Drawn hanging: stem at the top, the cup opening downwards.
  const petal = "M20 4 C 13 9, 10 24, 14 38 C 16 44, 24 44, 26 38 C 30 24, 27 9, 20 4 Z";
  return (
    <svg width={FLOWER_W} height={FLOWER_H} viewBox="0 0 40 64" className="overflow-visible">
      {[-30, 30, 0].map((a) => <path key={a} d={petal} fill="url(#crocus-back)" transform={`rotate(${a} 20 4)`} />)}
      {[-14, 14].map((a) => (
        <g key={a} transform={`rotate(${a} 20 4)`}>
          <path d={petal} fill="url(#crocus-front)" />
          <path d="M20 8 C 19 18, 18 28, 18 36 M20 8 C 21 18, 22 28, 22 36" stroke="#4E2470" strokeOpacity="0.3" strokeWidth="0.6" fill="none" />
        </g>
      ))}
      {/* yellow stamens */}
      <path d="M19 10 C 18 22, 17 30, 16 36 M21 10 C 22 22, 23 30, 24 36" stroke="#E8B43A" strokeWidth="1.4" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function SaffronFlowers() {
  const box = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce || !box.current) return;
    const root = box.current;
    const air = layer("saffron-air", 0);
    const pile = layer("saffron-pile", 30);
    const threads = Array.from(root.querySelectorAll<HTMLElement>("[data-stigma]")).filter((el) => el.offsetParent !== null);
    // A fixed, mixed-up order so it doesn't drop left to right.
    const order = threads.map((el, i) => ({ el, k: rnd(i, 3) })).sort((a, b) => a.k - b.k).map((o) => o.el);
    const timers: number[] = [];
    let started = false;

    const drop = (el: HTMLElement, i: number) => {
      const r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return; // only when you can see it happen
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const a = Number(el.dataset.angle) + Number(el.dataset.lean);
      const svg = el.querySelector("svg")!.cloneNode(true) as SVGElement;
      svg.style.transform = ""; // the falling copy carries the whole angle itself
      const t = document.createElement("div");
      t.style.cssText = `position:absolute;left:${cx - THREAD_W / 2}px;top:${cy - THREAD_H / 2}px;width:${THREAD_W}px;height:${THREAD_H}px;transform:rotate(${a}deg)`;
      svg.querySelector("path")!.setAttribute("fill", "url(#saffron-pile-g)");
      t.appendChild(svg);
      air.appendChild(t);
      el.style.opacity = "0";

      const rest = 4 + rnd(i, 7) * 6; // how far above the bottom edge its centre ends up
      const dy = innerHeight - rest - cy;
      const sway = (rnd(i, 5) < 0.5 ? -1 : 1) * (18 + rnd(i, 6) * 30);
      const land = (rnd(i, 8) < 0.5 ? -1 : 1) * (78 + rnd(i, 9) * 24);
      const spin = a + (land - a) * 0.5;
      const anim = t.animate(
        [
          { transform: `translate(0,0) rotate(${a}deg)` },
          { transform: `translate(${sway * 0.3}px, 6px) rotate(${a + 10}deg)`, offset: 0.06 },
          { transform: `translate(${sway}px, ${dy * 0.35}px) rotate(${spin}deg)`, offset: 0.4 },
          { transform: `translate(${-sway * 0.5}px, ${dy * 0.72}px) rotate(${spin + (land - spin) * 0.6}deg)`, offset: 0.75 },
          { transform: `translate(0, ${dy}px) rotate(${land}deg)` },
        ],
        { duration: Math.min(11000, Math.max(3500, (dy / 80) * 1000)), easing: "cubic-bezier(0.35, 0.05, 0.6, 1)", fill: "forwards" },
      );
      anim.onfinish = () => {
        // Lay it on the bottom edge for good, measured from the bottom so it stays put on resize.
        t.style.top = "auto";
        t.style.bottom = `${rest - THREAD_H / 2}px`;
        t.style.left = `${cx - THREAD_W / 2}px`;
        t.style.transform = `rotate(${land}deg)`;
        anim.cancel();
        pile.appendChild(t);
        while (pile.children.length > MAX_PILE + 1) pile.children[1].remove(); // keep the defs, drop the oldest
      };
    };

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
      io.disconnect();
      timers.forEach(clearTimeout);
    };
  }, [reduce]);

  return (
    <div ref={box} className="pointer-events-none absolute inset-x-0 top-0 h-[100px]" aria-hidden="true">
      <svg width="0" height="0" className="absolute">
        <defs>
          <linearGradient id="crocus-back" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#4E2470" />
            <stop offset="0.55" stopColor="#8457B2" />
            <stop offset="1" stopColor="#B08FD6" />
          </linearGradient>
          <linearGradient id="crocus-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#5E2E86" />
            <stop offset="0.5" stopColor="#9C72CB" />
            <stop offset="1" stopColor="#CDB6E8" />
          </linearGradient>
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
          style={{ left: `calc(${f.x}% - ${FLOWER_W / 2}px)`, transform: `rotate(${f.lean}deg)`, transformOrigin: "50% 0" }}
        >
          <div className="crocus-hang" style={{ animationDelay: `${-rnd(fi, 2) * 5}s` }}>
            {/* stem */}
            <div className="mx-auto w-[2px] bg-[#7E9A5A]" style={{ height: f.stem }} />
            <div className="relative">
              <Flower />
              {/* the three threads hanging out of the cup; these are the ones that drop */}
              {STIGMAS.map((a, si) => (
                <span
                  key={si}
                  data-stigma
                  data-angle={180 + a}
                  data-lean={f.lean}
                  className="absolute block transition-opacity duration-150"
                  style={{ left: FLOWER_W / 2 - THREAD_W / 2, top: 34, width: THREAD_W, height: THREAD_H, transform: `rotate(${a}deg)`, transformOrigin: "50% 0" }}
                >
                  <svg width={THREAD_W} height={THREAD_H} viewBox="0 0 20 100" className="block" style={{ transform: "rotate(180deg)" }}>
                    <path d={SHAPES[(fi + si) % SHAPES.length]} fill="url(#saffron-thread)" />
                  </svg>
                </span>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
