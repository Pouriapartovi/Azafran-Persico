"use client";

import { motion, useReducedMotion } from "framer-motion";
import { SHAPES } from "./saffron-drift";

// Loose saffron threads lying on the page, like the ones scattered on the flyer.
// Positions are in % of the box they sit in; they settle in gently when the box appears.
const THREADS = [
  { x: 8, y: 30, r: -58, s: 92 },
  { x: 30, y: 24, r: 34, s: 74 },
  { x: 52, y: 38, r: -14, s: 110 },
  { x: 18, y: 50, r: 72, s: 84 },
  { x: 62, y: 56, r: 128, s: 68 },
  { x: 4, y: 68, r: 20, s: 104 },
  { x: 36, y: 66, r: -96, s: 88 },
  { x: 70, y: 76, r: 46, s: 96 },
  { x: 22, y: 84, r: -32, s: 78 },
  { x: 48, y: 90, r: 104, s: 86 },
];

export function SaffronScatter({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  return (
    <div className={className} aria-hidden="true">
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
      {THREADS.map((t, i) => (
        <motion.svg
          key={i}
          viewBox="0 0 20 100"
          className="absolute drop-shadow-[0_2px_1.5px_rgba(90,20,8,0.18)]"
          style={{ left: `${t.x}%`, top: `${t.y}%`, width: t.s * 0.25, height: t.s * 1.25 }}
          initial={reduce ? false : { opacity: 0, rotate: t.r - 40, y: -30 }}
          whileInView={{ opacity: 1, rotate: t.r, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 1.4, delay: 0.15 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
        >
          <path d={SHAPES[i % SHAPES.length]} fill="url(#saffron-lying)" />
        </motion.svg>
      ))}
    </div>
  );
}
