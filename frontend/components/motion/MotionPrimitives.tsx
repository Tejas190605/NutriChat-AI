"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "@/contexts/ThemeContext";
import { clsx } from "clsx";

export const NUTRI_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const FadeIn: React.FC<{
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}> = ({ children, delay = 0, y = 14, className }) => {
  const { prefersReducedMotion } = useTheme();
  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.34, delay, ease: NUTRI_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export const RevealOnScroll: React.FC<{
  children: React.ReactNode;
  delay?: number;
  className?: string;
}> = ({ children, delay = 0, className }) => {
  const { prefersReducedMotion } = useTheme();
  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.38, delay, ease: NUTRI_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export const AnimatedCounter: React.FC<{
  value: number;
  suffix?: string;
  decimals?: number;
  className?: string;
}> = ({ value, suffix = "", decimals = 0, className }) => {
  const { prefersReducedMotion } = useTheme();
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplay(value);
      return;
    }
    const startVal = display;
    const diff = value - startVal;
    if (Math.abs(diff) < 0.01) {
      setDisplay(value);
      return;
    }
    const duration = 320;
    const startTime = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(startVal + diff * eased);
      if (t < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, prefersReducedMotion]);

  const formatted =
    decimals > 0 ? display.toFixed(decimals) : Math.round(display).toLocaleString();

  return (
    <span className={clsx("tabular-nums", className)}>
      {formatted}
      {suffix}
    </span>
  );
};

export const ScanBeam: React.FC<{ active: boolean }> = ({ active }) => {
  const { prefersReducedMotion } = useTheme();
  return (
    <AnimatePresence>
      {active && !prefersReducedMotion && (
        <motion.div
          initial={{ top: "4%", opacity: 0 }}
          animate={{ top: ["6%", "92%", "6%"], opacity: [0.2, 0.95, 0.2] }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.9, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute left-3 right-3 h-1 rounded-full bg-gradient-to-r from-transparent via-tangerine-soft to-transparent shadow-[0_0_16px_rgba(244,154,85,0.85)] z-20"
        />
      )}
    </AnimatePresence>
  );
};
