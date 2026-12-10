"use client";

import React from "react";
import Image from "next/image";
import { DetectedDishItem, calculateDishMacros } from "@/lib/nutrition-engine";
import { ScanBeam } from "@/components/motion/MotionPrimitives";
import { clsx } from "clsx";

interface DetectionOverlayProps {
  imageUrl: string;
  alt: string;
  items: DetectedDishItem[];
  hasAnnotatedRegions: boolean;
  scanning: boolean;
  selectedId: string | null;
  onSelect: (id: string) => void;
}

export const DetectionOverlay: React.FC<DetectionOverlayProps> = ({
  imageUrl,
  alt,
  items,
  hasAnnotatedRegions,
  scanning,
  selectedId,
  onSelect,
}) => {
  const annotatedItems = hasAnnotatedRegions
    ? items.filter((item) => Boolean(item.region))
    : [];

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-border bg-secondary select-none">
      <Image
        src={imageUrl}
        alt={alt}
        fill
        sizes="(max-width: 1024px) 100vw, 560px"
        className="object-cover"
      />

      <ScanBeam active={scanning} />

      {!scanning && annotatedItems.length > 0 && (
        <div className="absolute inset-0">
          {annotatedItems.map((item, idx) => {
            const region = item.region!;
            const isSelected = selectedId === item.id;
            const macros = calculateDishMacros(item);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelect(item.id)}
                onMouseEnter={() => onSelect(item.id)}
                style={{
                  left: `${region.x}%`,
                  top: `${region.y}%`,
                  width: `${region.w}%`,
                  height: `${region.h}%`,
                }}
                aria-label={`Select ${item.name} (${macros.calories} kcal)`}
                aria-pressed={isSelected}
                className={clsx(
                  "absolute rounded-xl border-2 transition-all duration-200 cursor-pointer group",
                  isSelected
                    ? "border-tangerine-soft bg-tangerine-soft/20 shadow-[0_0_0_3px_rgba(24,62,50,0.55)] z-20"
                    : "border-white/65 bg-black/10 hover:border-sage hover:bg-sage/15 z-10"
                )}
              >
                <span
                  className={clsx(
                    "absolute left-1.5 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold shadow-soft transition-transform",
                    region.y < 12 ? "top-1.5" : "-top-3",
                    isSelected
                      ? "bg-forest text-ivory scale-105"
                      : "bg-card/95 text-foreground"
                  )}
                >
                  <span>{idx + 1}</span>
                  <span className="hidden sm:inline truncate max-w-[92px]">{item.name}</span>
                </span>
              </button>
            );
          })}
        </div>
      )}

      {!scanning && !hasAnnotatedRegions && (
        <div className="absolute bottom-3 left-3 right-3 rounded-xl bg-card/92 backdrop-blur-md border border-border px-3 py-2 text-[11px] text-muted-foreground">
          Spatial bounding boxes are shown only when verified region coordinates are available.
          Inspect and adjust detected dishes in the panel beside this photo.
        </div>
      )}
    </div>
  );
};
