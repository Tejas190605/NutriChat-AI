"use client";

import React from "react";
import { clsx } from "clsx";

interface MacroBarProps {
  label: string;
  current: number;
  target: number;
  unit?: string;
  colorVar: string;
  sublabel?: string;
}

export const MacroBar: React.FC<MacroBarProps> = ({
  label,
  current,
  target,
  unit = "g",
  colorVar,
  sublabel,
}) => {
  const pct = target > 0 ? Math.min(100, Math.round((current / target) * 100)) : 0;

  return (
    <div className="space-y-1.5">
      <div className="flex items-baseline justify-between text-xs">
        <div className="flex items-center gap-2">
          <span
            className="h-2.5 w-2.5 rounded-full shrink-0"
            style={{ backgroundColor: colorVar }}
            aria-hidden="true"
          />
          <span className="font-semibold text-foreground">{label}</span>
          {sublabel && <span className="text-[11px] text-muted-foreground">{sublabel}</span>}
        </div>
        <span className="tabular-nums text-muted-foreground">
          <strong className="text-foreground font-semibold">{Math.round(current * 10) / 10}</strong> /{" "}
          {target}
          {unit}
        </span>
      </div>
      <div
        className={clsx("h-2 w-full rounded-full bg-secondary overflow-hidden")}
        role="progressbar"
        aria-label={label}
        aria-valuenow={Math.round(current)}
        aria-valuemin={0}
        aria-valuemax={target}
      >
        <div
          className="h-full rounded-full transition-all duration-500 ease-out"
          style={{ width: `${pct}%`, backgroundColor: colorVar }}
        />
      </div>
    </div>
  );
};
