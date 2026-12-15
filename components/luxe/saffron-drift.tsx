"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

// Saffron rain behind the page for about 15 to 20 seconds. Each thread falls a few times,
// then on its last fall it comes to rest along the bottom of the screen, so a small pile builds
// up while the rain goes on. Once everything has landed the pile stays a moment and fades out.
// It never loops forever, so it doesn't distract while someone reads the menu.
const COUNT = 26;
const STAY = 3; // seconds the pile stays before fading
const FADE = 1.5;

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
  const size = 60 + rnd(i, 3) * 80; // px tall
  const dur = 5 + rnd(i, 5) * 2.5; // seconds for one fall through the screen
  // Rain until somewhere between 8 and 13 seconds, then make the last, landing fall.
  const rainEnd = 8 + rnd(i, 10) * 5;
  const loops = Math.ceil(rainEnd / dur);
  const phase = loops * dur - rainEnd; // start part-way through a fall so the loops end right on time
  const landDur = dur * 0.85;
  return {
    left: ((i * 100) / COUNT + rnd(i, 1) * 6) % 97,
    size,
    tilt: -35 + rnd(i, 4) * 70,
    spin: (rnd(i, 6) < 0.5 ? -1 : 1) * (40 + rnd(i, 6) * 120),
    // lying almost flat once it lands, some leaning left, some right
    land: (rnd(i, 6) < 0.5 ? -1 : 1) * (62 + rnd(i, 7) * 40),
    // the thread's centre ends a little above the bottom edge, so some overlap like a small pile
    rest: `calc(100vh - ${Math.round(size / 2 + 4 + rnd(i, 9) * 22)}px)`,
    dur, phase, loops, rainEnd, landDur,
    sway: 14 + rnd(i, 8) * 26,
    shape: i % 3,
  };
});
const LAND_BY = Math.max(...THREADS.map((t) => t.rainEnd + t.landDur));

export function SaffronDrift() {
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<"off" | "fall" | "fade">("off");

  useEffect(() => {
    if (reduce) return;
    setPhase("fall");
    const a = setTimeout(() => setPhase("fade"), (LAND_BY + STAY) * 1000);
    const b = setTimeout(() => setPhase("off"), (LAND_BY + STAY + FADE) * 1000);
    return () => { clearTimeout(a); clearTimeout(b); };
  }, [reduce]);

  if (phase === "off") return null;
  const fade = { opacity: phase === "fade" ? 0 : 1, transitionDuration: `${FADE}s` };
  return (
    <>
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden transition-opacity ease-out"
      style={fade}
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
          className="absolute top-0 block will-change-transform"
          style={{
            left: `${t.left}%`,
            // rain first, then one last fall that ends lying at the bottom
            animation: `saffron-fall ${t.dur}s linear ${-t.phase}s ${t.loops}, saffron-land ${t.landDur}s cubic-bezier(0.3, 0.1, 0.55, 1) ${t.rainEnd}s 1 forwards`,
            ["--sway" as string]: `${t.sway}px`,
            ["--spin" as string]: `${t.spin}deg`,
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
    {/* The pile: once a thread has landed, it shows on top of everything along the bottom edge,
        so the little heap is visible even over photos. */}
    <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden transition-opacity ease-out" style={fade} aria-hidden="true">
      {THREADS.map((t, i) => (
        <span
          key={i}
          className="absolute top-0 block"
          style={{
            left: `${t.left}%`,
            transform: `translate3d(0, ${t.rest}, 0) rotate(${t.land}deg)`,
            animation: `saffron-settle 0.35s ease-out ${t.rainEnd + t.landDur - 0.15}s 1 both`,
          }}
        >
          <svg width={t.size * 0.22} height={t.size} viewBox="0 0 20 100" className="drop-shadow-[0_2px_1.5px_rgba(90,20,8,0.2)]">
            <path d={SHAPES[t.shape]} fill="url(#saffron-thread)" />
          </svg>
        </span>
      ))}
    </div>
    </>
  );
}
