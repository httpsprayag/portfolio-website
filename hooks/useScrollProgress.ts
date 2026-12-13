"use client";

import { useMotionValueEvent, useScroll } from "framer-motion";
import { useState } from "react";

/** Returns 0-1 scroll progress for the whole document, driven by Framer Motion. */
export function useScrollProgress() {
  const { scrollYProgress } = useScroll();
  const [progress, setProgress] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setProgress(latest);
  });

  return progress;
}
