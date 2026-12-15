"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";

// A few saffron threads float behind the page and drift at different speeds as you scroll,
// like the threads on the flyer. They sit under the content, so they only show on white areas.
const COUNT = 11;
// Fixed pseudo-random values so the server and the browser draw the same threads.
const rnd = (i: number, s: number) => {
  const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453;
  return x - Math.floor(x);
};
const THREADS = Array.from({ length: COUNT }, (_, i) => ({
  left: (i % 2 === 0 ? 2 : 52) + rnd(i, 1) * 44, // spread over both halves of the screen
  top: rnd(i, 2), // start position, as a share of the loop height
  size: 34 + rnd(i, 3) * 40, // px tall
  rot: -60 + rnd(i, 4) * 120,
  speed: 0.18 + rnd(i, 5) * 0.55, // how fast it travels against the scroll
  spin: (rnd(i, 6) - 0.5) * 0.12, // degrees per scrolled pixel
  sway: 12 + rnd(i, 7) * 30,
  opacity: 0.35 + rnd(i, 8) * 0.3,
}));

function Thread({ t, i, scroll, loop }: { t: (typeof THREADS)[number]; i: number; scroll: MotionValue<number>; loop: number }) {
  const y = useTransform(scroll, (v) => {
    const travel = (t.top * loop - v * t.speed) % loop;
    return (travel < 0 ? travel + loop : travel) - 120;
  });
  const x = useTransform(scroll, (v) => Math.sin(v / 380 + i) * t.sway);
  const rotate = useTransform(scroll, (v) => t.rot + v * t.spin);
  return (
    <motion.div className="absolute" style={{ left: `${t.left}%`, top: 0, y, x, rotate, opacity: t.opacity }}>
      <svg width={t.size * 0.16} height={t.size} viewBox="0 0 16 100" aria-hidden="true">
        <defs>
          <linearGradient id={`thr${i}`} x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor="#E9C77B" />
            <stop offset="0.18" stopColor="#B8320F" />
            <stop offset="0.7" stopColor="#C8371A" />
            <stop offset="1" stopColor="#E0611B" />
          </linearGradient>
        </defs>
        {/* A saffron stigma: a fine stem that opens into a frilled trumpet. */}
        <path d="M8 100 C 7.6 80, 7.3 60, 6.6 40 C 6 26, 2.6 14, 1.6 2 C 4 4.6, 6 3.4, 8 4.6 C 10 3.4, 12 4.6, 14.4 2 C 13.4 14, 10 26, 9.4 40 C 8.7 60, 8.4 80, 8 100 Z" fill={`url(#thr${i})`} />
      </svg>
    </motion.div>
  );
}

export function SaffronDrift() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const smooth = useSpring(scrollY, { stiffness: 60, damping: 20, mass: 0.6 });
  const [loop, setLoop] = useState(1200);
  useEffect(() => {
    const set = () => setLoop(window.innerHeight + 240);
    set();
    window.addEventListener("resize", set);
    return () => window.removeEventListener("resize", set);
  }, []);
  if (reduce) return null;
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {THREADS.map((t, i) => <Thread key={i} t={t} i={i} scroll={smooth} loop={loop} />)}
    </div>
  );
}
