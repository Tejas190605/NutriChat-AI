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
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#243F34] bg-[#0B1713] select-none">
      <Image
        src={imageUrl}
        alt={alt}
        fill
        sizes="(max-width: 1024px) 100vw, 600px"
        className="object-cover"
      />

      {/* Camera optical vignette + corner reticle brackets */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/20 pointer-events-none" />
      <svg
        viewBox="0 0 100 75"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full pointer-events-none"
      >
        <path d="M4 11V4H11 M89 4H96V11 M4 64V71H11 M89 71H96V64" stroke="rgba(154,209,139,0.45)" strokeWidth="0.45" fill="none" />
      </svg>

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
                  "absolute rounded-xl border transition-all duration-200 cursor-pointer group",
                  isSelected
                    ? "border-[#F49A55] bg-[#F49A55]/18 shadow-[0_0_0_2px_rgba(244,154,85,0.45)] z-20"
                    : "border-white/50 bg-black/5 hover:border-[#9AD18B] hover:bg-[#9AD18B]/12 z-10"
                )}
              >
                <span
                  className={clsx(
                    "absolute left-1.5 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-mono font-semibold shadow-elevated transition-transform",
                    region.y < 12 ? "top-1.5" : "-top-3",
                    isSelected
                      ? "bg-[#F49A55] text-[#0F211B] scale-105"
                      : "bg-[#0F211B]/90 text-[#FAF9F5] border border-white/20"
                  )}
                >
                  <span>0{idx + 1}</span>
                  <span className="hidden sm:inline font-sans truncate max-w-[96px]">{item.name}</span>
                </span>
              </button>
            );
          })}
        </div>
      )}

      {!scanning && !hasAnnotatedRegions && (
        <div className="absolute bottom-3 left-3 right-3 rounded-xl bg-[#0F211B]/90 backdrop-blur-md border border-white/15 px-3.5 py-2 text-[11px] text-[#FAF9F5]/85">
          Spatial bounding regions appear only when verified localization coordinates are available.
          Adjust dishes cleanly in the specification panel beside this image.
        </div>
      )}
    </div>
  );
};
