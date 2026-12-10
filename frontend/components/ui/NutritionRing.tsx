"use client";

import React from "react";
import { motion } from "framer-motion";
import { useTheme } from "@/contexts/ThemeContext";
import { AnimatedCounter } from "@/components/motion/MotionPrimitives";

interface NutritionRingProps {
  consumed: number;
  target: number;
  proteinPct?: number;
  carbsPct?: number;
  fatPct?: number;
  size?: number;
  darkSurface?: boolean;
  activeMetric?: "calories" | "protein" | "carbs" | "fat";
  activeLabel?: string;
  activeValue?: string;
  activeSub?: string;
}

export const NutritionRing: React.FC<NutritionRingProps> = ({
  consumed,
  target,
  proteinPct = 0,
  carbsPct = 0,
  fatPct = 0,
  size = 228,
  darkSurface = false,
  activeMetric = "calories",
  activeLabel,
  activeValue,
  activeSub,
}) => {
  const { prefersReducedMotion } = useTheme();
  const safeTarget = Math.max(1, target);
  const rawPct = consumed / safeTarget;
  const calPct = Math.min(Math.max(rawPct, 0), 1);
  const remaining = target - consumed;
  const pctDisplay = Math.round(rawPct * 100);

  const cx = size / 2;
  const cy = size / 2;
  const outerR = size * 0.445;
  const midR = size * 0.37;
  const innerR = size * 0.305;

  const arcProps = (r: number, pct: number, strokeWidth: number) => {
    const clamped = Math.min(Math.max(pct, 0), 1);
    const circ = 2 * Math.PI * r;
    return {
      r,
      circ,
      offset: circ - clamped * circ,
      strokeWidth,
    };
  };

  const calArc = arcProps(outerR, calPct, 14);
  const proArc = arcProps(midR, proteinPct, 8);
  const carbArc = arcProps(innerR, carbsPct, 6);
  const trackStroke = darkSurface ? "rgba(255,255,255,0.10)" : "rgba(23,34,29,0.08)";

  return (
    <div
      className="relative inline-flex items-center justify-center shrink-0"
      style={{ width: size, height: size }}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="-rotate-90"
        role="img"
        aria-label={`Daily energy intake ${consumed} of ${target} kcal (${pctDisplay}%), protein ${Math.round(
          proteinPct * 100
        )}%, carbs ${Math.round(carbsPct * 100)}%, fats ${Math.round(fatPct * 100)}%`}
      >
        {/* Subtle tick ring */}
        <circle
          cx={cx}
          cy={cy}
          r={outerR + 10}
          fill="none"
          stroke={darkSurface ? "rgba(154,209,139,0.16)" : "rgba(24,62,50,0.10)"}
          strokeWidth="1"
          strokeDasharray="2 7"
        />

        {/* Energy Track + Arc */}
        <circle cx={cx} cy={cy} r={calArc.r} fill="none" stroke={trackStroke} strokeWidth={calArc.strokeWidth} />
        <motion.circle
          cx={cx}
          cy={cy}
          r={calArc.r}
          fill="none"
          stroke="#F49A55"
          strokeOpacity={activeMetric === "calories" ? 1 : 0.45}
          strokeWidth={calArc.strokeWidth}
          strokeLinecap="round"
          strokeDasharray={calArc.circ}
          initial={prefersReducedMotion ? false : { strokeDashoffset: calArc.circ }}
          animate={{ strokeDashoffset: calArc.offset }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Protein Orbit */}
        <circle cx={cx} cy={cy} r={proArc.r} fill="none" stroke={trackStroke} strokeWidth={proArc.strokeWidth} />
        <motion.circle
          cx={cx}
          cy={cy}
          r={proArc.r}
          fill="none"
          stroke="#9AD18B"
          strokeOpacity={activeMetric === "protein" ? 1 : 0.7}
          strokeWidth={proArc.strokeWidth}
          strokeLinecap="round"
          strokeDasharray={proArc.circ}
          initial={prefersReducedMotion ? false : { strokeDashoffset: proArc.circ }}
          animate={{ strokeDashoffset: proArc.offset }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Carbs Orbit */}
        <circle cx={cx} cy={cy} r={carbArc.r} fill="none" stroke={trackStroke} strokeWidth={carbArc.strokeWidth} />
        <motion.circle
          cx={cx}
          cy={cy}
          r={carbArc.r}
          fill="none"
          stroke={activeMetric === "fat" ? "#B9AFE7" : "#F2E6A5"}
          strokeWidth={carbArc.strokeWidth}
          strokeLinecap="round"
          strokeDasharray={carbArc.circ}
          initial={prefersReducedMotion ? false : { strokeDashoffset: carbArc.circ }}
          animate={{ strokeDashoffset: activeMetric === "fat" ? arcProps(innerR, fatPct, 6).offset : carbArc.offset }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-8 pointer-events-none">
        <span
          className={
            darkSurface
              ? "font-mono text-[9px] uppercase tracking-[0.16em] text-[#9AD18B]"
              : "font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground"
          }
        >
          {activeLabel || (remaining >= 0 ? "Remaining" : "Above target")}
        </span>
        <span
          className={
            darkSurface
              ? "font-display text-3xl font-medium text-[#FAF9F5] tabular-nums mt-0.5 leading-none"
              : "font-display text-3xl font-medium text-foreground tabular-nums mt-0.5 leading-none"
          }
        >
          {activeValue ?? <AnimatedCounter value={Math.abs(remaining)} />}
        </span>
        <span
          className={
            darkSurface
              ? "text-[10px] text-[#B8C7BC] tabular-nums mt-1 leading-tight"
              : "text-[10px] text-muted-foreground tabular-nums mt-1 leading-tight"
          }
        >
          {activeSub || (
            <>
              kcal · <strong className={darkSurface ? "text-white" : "text-foreground"}>{consumed.toLocaleString()}</strong> /{" "}
              {target.toLocaleString()}
            </>
          )}
        </span>
      </div>
    </div>
  );
};
