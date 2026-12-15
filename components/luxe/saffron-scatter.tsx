"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { SHAPES } from "./saffron-drift";

// A saffron crocus holding its red threads. Scrolling down, the threads come loose one by one,
// tumble out of the flower and land scattered on the page like on the flyer.
// Scrolling back up gathers them into the flower again.

// Where the threads leave the flower, in % of the box.
const FX = 46;
const FY = 22;

// Where each thread lands (x, y in %, final angle) and how big it is.
const THREADS = [
  { x: 10, y: 52, r: -58, s: 92, spin: 1, drift: 38 },
  { x: 34, y: 46, r: 34, s: 74, spin: -1, drift: 46 },
  { x: 58, y: 58, r: -14, s: 110, spin: 1, drift: -56 },
  { x: 20, y: 70, r: 72, s: 84, spin: -1, drift: 68 },
  { x: 66, y: 74, r: 128, s: 68, spin: 1, drift: -68 },
  { x: 6, y: 86, r: 20, s: 104, spin: -1, drift: -40 },
  { x: 40, y: 82, r: -96, s: 88, spin: 1, drift: 60 },
  { x: 74, y: 94, r: 46, s: 96, spin: -1, drift: 54 },
  { x: 24, y: 96, r: -32, s: 78, spin: 1, drift: -28 },
  { x: 52, y: 99, r: 104, s: 86, spin: -1, drift: -50 },
];

type T = (typeof THREADS)[number];
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number) => Math.min(1, Math.max(0, v));
const ease = (k: number) => k * k * (3 - 2 * k);

function Thread({ t, i, p }: { t: T; i: number; p: MotionValue<number> }) {
  const w = t.s * 0.25;
  const h = t.s * 1.25;
  // Fanned out of the flower, like the three stigmas of a real crocus but fuller.
  const fan = -40 + (i * 80) / (THREADS.length - 1);
  // Each thread lets go a little after the one before it.
  const start = -0.5 + i * 0.04;
  const k = useTransform(p, (v) => ease(clamp((v - start) / 0.5)));
  const left = useTransform(k, (v) => `calc(${lerp(FX, t.x, v)}% - ${w / 2}px)`);
  // A small lift as it comes free, then it falls.
  const top = useTransform(k, (v) => `calc(${lerp(FY, t.y, v) - Math.sin(Math.PI * v) * 9}% - ${h}px)`);
  // It tumbles on the way down and keeps turning slowly once it has landed.
  const rotate = useTransform([k, p] as MotionValue<number>[], ([kv, pv]: number[]) => lerp(fan, t.r + 360 * t.spin, kv) + Math.max(0, pv - (start + 0.5)) * t.drift);
  const scale = useTransform(k, (v) => lerp(0.55, 1, v));
  return (
    <motion.svg
      viewBox="0 0 20 100"
      className="absolute drop-shadow-[0_2px_1.5px_rgba(90,20,8,0.18)]"
      style={{ left, top, width: w, height: h, rotate, scale, transformOrigin: "50% 100%" }}
    >
      <path d={SHAPES[i % SHAPES.length]} fill="url(#saffron-lying)" />
    </motion.svg>
  );
}

// One petal, drawn standing up from the base of the cup at (60, 96).
const PETAL = "M60 96 C 44 86, 34 58, 42 30 C 47 14, 58 10, 62 16 C 70 28, 72 58, 66 82 C 64 90, 62 94, 60 96 Z";

function Crocus() {
  return (
    <svg viewBox="0 0 120 200" className="crocus-sway h-full w-full overflow-visible">
      <defs>
        <linearGradient id="crocus-back" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#5B2E7E" />
          <stop offset="0.55" stopColor="#8D5CB8" />
          <stop offset="1" stopColor="#B994DC" />
        </linearGradient>
        <linearGradient id="crocus-front" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#6E3A95" />
          <stop offset="0.5" stopColor="#A57ACF" />
          <stop offset="1" stopColor="#D3BBEA" />
        </linearGradient>
      </defs>
      {/* stem and grass-like leaves */}
      <path d="M60 96 C 60 130, 58 160, 60 200" stroke="#7E9A5A" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M58 200 C 50 160, 40 132, 30 112" stroke="#6F8C4C" strokeWidth="2.6" fill="none" strokeLinecap="round" />
      <path d="M62 200 C 70 158, 82 134, 94 118" stroke="#6F8C4C" strokeWidth="2.6" fill="none" strokeLinecap="round" />
      {/* back petals */}
      {[-46, 0, 46].map((a) => (
        <path key={a} d={PETAL} fill="url(#crocus-back)" transform={`rotate(${a} 60 96)`} />
      ))}
      {/* front petals, a little lighter, with fine veins */}
      {[-24, 24].map((a) => (
        <g key={a} transform={`rotate(${a} 60 96)`}>
          <path d={PETAL} fill="url(#crocus-front)" />
          <path d="M60 92 C 58 70, 56 48, 54 30 M60 92 C 62 70, 64 50, 63 32" stroke="#5B2E7E" strokeOpacity="0.35" strokeWidth="0.8" fill="none" />
        </g>
      ))}
      {/* yellow stamens peeking out of the cup */}
      <path d="M57 90 C 56 76, 54 66, 52 60 M63 90 C 64 76, 66 66, 68 60" stroke="#E8B43A" strokeWidth="2.2" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function SaffronScatter({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const eased = useSpring(scrollYProgress, { stiffness: 110, damping: 24, mass: 0.5 });
  // -1 as the box comes in at the bottom, 1 as it leaves at the top.
  // With reduced motion the threads simply lie where they land.
  const p = useTransform(eased, (v) => (reduce ? 0.6 : v * 2 - 1));
  return (
    <div ref={ref} className={className} aria-hidden="true">
      <svg width="0" height="0" className="absolute">
        <defs>
          <linearGradient id="saffron-lying" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor="#F3D9A0" />
            <stop offset="0.16" stopColor="#E89A4A" />
            <stop offset="0.3" stopColor="#B8261A" />
            <stop offset="0.85" stopColor="#A3170F" />
            <stop offset="1" stopColor="#D2401E" />
          </linearGradient>
        </defs>
      </svg>
      {/* the flower: its cup (x 60, y 96 of 120x200) sits just under where the threads come out */}
      <div className="absolute" style={{ left: `calc(${FX}% - 60px)`, top: `calc(${FY}% - 72px)`, width: 120, height: 200 }}>
        <Crocus />
      </div>
      {THREADS.map((t, i) => <Thread key={i} t={t} i={i} p={p} />)}
    </div>
  );
}
