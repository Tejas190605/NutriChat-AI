import React from "react";
import { clsx } from "clsx";

interface BrandMarkProps {
  size?: "sm" | "md" | "lg";
  showTagline?: boolean;
  inverted?: boolean;
  className?: string;
}

/**
 * NutriChat V3 Atelier emblem: concentric ceramic plate geometry enclosing
 * a botanical leaf rib, conversational notch, and optical crosshair reticles.
 */
export const BrandIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    aria-hidden="true"
    className={clsx("shrink-0", className)}
  >
    <rect width="64" height="64" rx="18" className="fill-[#0F211B] dark:fill-[#1D3B30]" />
    {/* Outer Ceramic Plate + Conversational Speech Break */}
    <path
      d="M46 46.5L51 50L48.5 42.5A20 20 0 1 0 38 51.1"
      className="stroke-[#FAF9F5]"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Optical Scanner Reticle Corner Ticks */}
    <path d="M12 16V12H16M48 12H52V16M12 48V52H16" className="stroke-[#9AD18B]/70" strokeWidth="1.75" strokeLinecap="round" />
    {/* Botanical Leaf / Grain Core */}
    <path
      d="M21 37C21 26.5 29.5 19.5 42 19C41.5 31.5 33.5 39 21 37Z"
      className="fill-[#9AD18B]"
    />
    <path
      d="M23 36C28 32 33 27.5 39.5 21.5"
      className="stroke-[#0F211B]"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    {/* Persimmon Seed Dot */}
    <circle cx="44" cy="18" r="4" className="fill-[#F49A55]" />
  </svg>
);

export const BrandMark: React.FC<BrandMarkProps> = ({
  size = "md",
  showTagline = false,
  inverted = false,
  className,
}) => {
  const iconSizes = {
    sm: "h-8 w-8",
    md: "h-9 w-9",
    lg: "h-11 w-11",
  };
  const textSizes = {
    sm: "text-base",
    md: "text-xl",
    lg: "text-2xl",
  };

  return (
    <div className={clsx("inline-flex items-center gap-2.5", className)}>
      <BrandIcon className={iconSizes[size]} />
      <div className="flex flex-col leading-none">
        <span
          className={clsx(
            "font-display font-medium tracking-tight",
            inverted ? "text-[#FAF9F5]" : "text-foreground",
            textSizes[size]
          )}
        >
          Nutri<span className="italic font-normal">Chat</span>
          <span className="text-[#D96B27] dark:text-[#F49A55]">.</span>
        </span>
        {showTagline && (
          <span
            className={clsx(
              "font-mono text-[9px] font-medium tracking-[0.18em] uppercase mt-1",
              inverted ? "text-[#9AD18B]" : "text-muted-foreground"
            )}
          >
            Food Intelligence
          </span>
        )}
      </div>
    </div>
  );
};
