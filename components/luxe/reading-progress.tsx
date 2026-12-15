"use client";

import { motion, useScroll, useSpring } from "framer-motion";

// A thin saffron line under the menu bar that fills as you read.
export function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });
  return <motion.div aria-hidden="true" style={{ scaleX }} className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-[0%] bg-saffron rtl:origin-[100%]" />;
}
