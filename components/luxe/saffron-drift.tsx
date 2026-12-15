"use client";

import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";

// Saffron threads falling slowly behind the page, like a light rain.
// They fall on their own (CSS), sway a little, and the whole layer drifts with the scroll.
// They sit under the content, so they only show on white areas.
const COUNT = 26;
// Fixed pseudo-random values so the server and the browser draw the same threads.
const rnd = (i: number, s: number) => {
  const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453;
  return x - Math.floor(x);
};

// Three slightly different curls of a real stigma: a fine pale stem that turns deep red
// and opens into a small frilled trumpet at the top.
export const SHAPES = [
  "M10 100 C 9.4 84, 11.6 70, 10.6 56 C 9.6 42, 7 30, 6.4 16 C 6.1 10, 3.4 6, 2.6 1.5 C 5.6 3.6, 7.6 2.4, 9.4 4 C 11.4 2.2, 13.8 3.2, 16.4 1 C 15 7, 11.6 11, 10.8 17 C 10.4 30, 12.6 42, 13.2 56 C 13.8 70, 11.4 84, 10.8 100 Z",
  "M9 100 C 10.6 86, 8 72, 8.4 58 C 8.8 44, 11.6 30, 10.8 16 C 10.4 10, 7.8 6, 6.6 1.6 C 9.4 3.6, 11.4 2.4, 13.2 4 C 15.2 2.2, 17.2 3.4, 19 1.2 C 17.4 7, 14.8 11, 14.4 17 C 14.6 30, 12.4 44, 11.6 58 C 11 72, 12.8 86, 10 100 Z",
  "M10 100 C 8.8 82, 9.6 66, 9 50 C 8.4 36, 6.6 24, 6.8 14 C 6.8 9, 4.6 5, 3.6 1.2 C 6.6 3.2, 8.4 2, 10.4 3.8 C 12.2 2, 14.6 3, 17 1 C 15.6 6.6, 12 10.6, 11.4 15 C 11 25, 12.4 37, 12.2 50 C 12 66, 11.4 82, 10.8 100 Z",
];

const THREADS = Array.from({ length: COUNT }, (_, i) => ({
  left: ((i * 100) / COUNT + rnd(i, 1) * 9) % 100, // spread across the width
  size: 60 + rnd(i, 3) * 80, // px tall
  tilt: -35 + rnd(i, 4) * 70,
  spin: (rnd(i, 6) < 0.5 ? -1 : 1) * (40 + rnd(i, 6) * 120), // degrees turned on the way down
  dur: 16 + rnd(i, 5) * 16, // seconds to fall one screen
  delay: -rnd(i, 2) * 32, // negative, so the rain is already falling on load
  sway: 14 + rnd(i, 7) * 26,
  opacity: 0.8 + rnd(i, 8) * 0.2,
  shape: i % 3,
}));

export function SaffronDrift() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const smooth = useSpring(scrollY, { stiffness: 50, damping: 18, mass: 0.6 });
  // Scrolling pushes the rain a little, so it feels like part of the page.
  const y = useTransform(smooth, (v) => -((v * 0.15) % 400));
  if (reduce) return null;
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <svg width="0" height="0" className="absolute">
        <defs>
          <linearGradient id="saffron-thread" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor="#F3D9A0" />
            <stop offset="0.16" stopColor="#E89A4A" />
            <stop offset="0.3" stopColor="#B8261A" />
            <stop offset="0.85" stopColor="#A3170F" />
            <stop offset="1" stopColor="#D2401E" />
          </linearGradient>
        </defs>
      </svg>
      <motion.div className="absolute inset-x-0 -top-[400px] bottom-0" style={{ y }}>
        {THREADS.map((t, i) => (
          <span
            key={i}
            className="saffron-fall absolute top-0 block"
            style={{
              left: `${t.left}%`,
              opacity: t.opacity,
              animationDuration: `${t.dur}s`,
              animationDelay: `${t.delay}s`,
              ["--sway" as string]: `${t.sway}px`,
              ["--tilt" as string]: `${t.tilt}deg`,
              ["--spin" as string]: `${t.spin}deg`,
            }}
          >
            <svg width={t.size * 0.22} height={t.size} viewBox="0 0 20 100">
              <path d={SHAPES[t.shape]} fill="url(#saffron-thread)" />
            </svg>
          </span>
        ))}
      </motion.div>
    </div>
  );
}
