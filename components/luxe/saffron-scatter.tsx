"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { SHAPES } from "./saffron-shapes";

// Loose saffron threads lying on the page, like the ones scattered on the flyer.
// Positions are in % of the box they sit in. As you scroll up or down each thread
// turns and drifts a little in its own direction, so the pile keeps rearranging.
const THREADS = [
  { x: 8, y: 30, r: -58, s: 92, turn: 38, dx: 18, dy: -40 },
  { x: 30, y: 24, r: 34, s: 74, turn: 46, dx: -14, dy: 30 },
  { x: 52, y: 38, r: -14, s: 110, turn: -56, dx: 10, dy: -55 },
  { x: 18, y: 50, r: 72, s: 84, turn: 68, dx: 22, dy: 35 },
  { x: 62, y: 56, r: 128, s: 68, turn: -68, dx: -20, dy: -25 },
  { x: 4, y: 68, r: 20, s: 104, turn: -130, dx: 16, dy: 50 },
  { x: 36, y: 66, r: -96, s: 88, turn: 106, dx: -12, dy: -45 },
  { x: 70, y: 76, r: 46, s: 96, turn: 54, dx: -24, dy: 28 },
  { x: 22, y: 84, r: -32, s: 78, turn: -28, dx: 14, dy: -32 },
  { x: 48, y: 90, r: 104, s: 86, turn: -74, dx: -16, dy: 40 },
];

type T = (typeof THREADS)[number];

function Thread({ t, i, p }: { t: T; i: number; p: MotionValue<number> }) {
  // p runs from -1 (box entering from below) to 1 (box leaving at the top).
  const rotate = useTransform(p, (v) => t.r + v * t.turn);
  const x = useTransform(p, (v) => v * t.dx);
  const y = useTransform(p, (v) => v * t.dy);
  return (
    <motion.svg
      viewBox="0 0 20 100"
      className="absolute drop-shadow-[0_2px_1.5px_rgba(90,20,8,0.18)]"
      style={{ left: `${t.x}%`, top: `${t.y}%`, width: t.s * 0.25, height: t.s * 1.25, rotate, x, y }}
    >
      <path d={SHAPES[i % SHAPES.length]} fill="url(#saffron-lying)" />
    </motion.svg>
  );
}

export function SaffronScatter({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const eased = useSpring(scrollYProgress, { stiffness: 60, damping: 20, mass: 0.5 });
  const p = useTransform(eased, (v) => (reduce ? 0 : v * 2 - 1));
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
      {THREADS.map((t, i) => <Thread key={i} t={t} i={i} p={p} />)}
    </div>
  );
}
