"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

// A short shower of saffron threads when the page opens. They fall once, pile up along
// the bottom of the screen, stay for a moment and then fade away. It plays once per visit,
// so it never starts again while someone is reading the menu.
const COUNT = 26;
const SEEN_KEY = "saffron-shower-seen";
const LAND_BY = 5.6; // seconds until the last thread lands
const STAY = 2.2; // seconds the pile stays before fading
const FADE = 1.2;

// Fixed pseudo-random values so every visit looks the same.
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

const THREADS = Array.from({ length: COUNT }, (_, i) => {
  const size = 60 + rnd(i, 3) * 70; // px tall
  return {
    left: ((i * 100) / COUNT + rnd(i, 1) * 6) % 97,
    size,
    tilt: -35 + rnd(i, 4) * 70,
    // lying almost flat once it lands, some leaning left, some right
    land: (rnd(i, 6) < 0.5 ? -1 : 1) * (62 + rnd(i, 7) * 40),
    // the thread's centre ends a little above the bottom edge, so a few overlap like a small pile
    rest: `calc(100vh - ${Math.round(size / 2 + 4 + rnd(i, 9) * 22)}px)`,
    dur: 2.4 + rnd(i, 5) * 1.4,
    delay: rnd(i, 2) * 1.6,
    sway: 14 + rnd(i, 8) * 26,
    shape: i % 3,
  };
});

export function SaffronDrift() {
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<"off" | "fall" | "fade">("off");

  useEffect(() => {
    if (reduce) return;
    let seen = false;
    try {
      seen = sessionStorage.getItem(SEEN_KEY) === "1";
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {}
    if (seen) return;
    setPhase("fall");
    const a = setTimeout(() => setPhase("fade"), (LAND_BY + STAY) * 1000);
    const b = setTimeout(() => setPhase("off"), (LAND_BY + STAY + FADE) * 1000);
    return () => { clearTimeout(a); clearTimeout(b); };
  }, [reduce]);

  if (phase === "off") return null;
  return (
    <div
      className="pointer-events-none fixed inset-0 z-[60] overflow-hidden transition-opacity ease-out"
      style={{ opacity: phase === "fade" ? 0 : 1, transitionDuration: `${FADE}s` }}
      aria-hidden="true"
    >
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
      {THREADS.map((t, i) => (
        <span
          key={i}
          className="saffron-fall absolute top-0 block"
          style={{
            left: `${t.left}%`,
            animationDuration: `${t.dur}s`,
            animationDelay: `${t.delay}s`,
            ["--sway" as string]: `${t.sway}px`,
            ["--tilt" as string]: `${t.tilt}deg`,
            ["--land" as string]: `${t.land}deg`,
            ["--rest" as string]: t.rest,
          }}
        >
          <svg width={t.size * 0.22} height={t.size} viewBox="0 0 20 100" className="drop-shadow-[0_2px_1.5px_rgba(90,20,8,0.2)]">
            <path d={SHAPES[t.shape]} fill="url(#saffron-thread)" />
          </svg>
        </span>
      ))}
    </div>
  );
}
