"use client";

import React from "react";
import { motion } from "framer-motion";
import { useTheme } from "@/contexts/ThemeContext";
import { AnimatedCounter } from "@/components/motion/MotionPrimitives";

interface NutritionRingProps {
  consumed: number;
  target: number;
  size?: number;
  strokeWidth?: number;
}

export const NutritionRing: React.FC<NutritionRingProps> = ({
  consumed,
  target,
  size = 186,
  strokeWidth = 14,
}) => {
  const { prefersReducedMotion } = useTheme();
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const safeTarget = Math.max(1, target);
  const rawPct = consumed / safeTarget;
  const clampedPct = Math.min(Math.max(rawPct, 0), 1);
  const offset = circumference - clampedPct * circumference;
  const remaining = target - consumed;
  const pctDisplay = Math.round(rawPct * 100);

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="-rotate-90"
        role="img"
        aria-label={`Daily energy intake ${consumed} of ${target} kcal (${pctDisplay}%)`}
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className="text-secondary"
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--nutrient-calories)"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={prefersReducedMotion ? false : { strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
          {remaining >= 0 ? "Remaining" : "Above target"}
        </span>
        <span className="font-display text-3xl font-semibold text-foreground tabular-nums mt-0.5">
          <AnimatedCounter value={Math.abs(remaining)} />
        </span>
        <span className="text-xs text-muted-foreground tabular-nums">
          kcal · <strong className="text-foreground">{consumed.toLocaleString()}</strong> /{" "}
          {target.toLocaleString()}
        </span>
      </div>
    </div>
  );
};
