import React from "react";
import { clsx } from "clsx";

interface BrandMarkProps {
  size?: "sm" | "md" | "lg";
  showTagline?: boolean;
  className?: string;
}

export const BrandIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    aria-hidden="true"
    className={clsx("shrink-0", className)}
  >
    <rect width="64" height="64" rx="18" className="fill-forest dark:fill-[#224B3E]" />
    <circle
      cx="32"
      cy="34"
      r="17"
      className="stroke-ivory"
      strokeWidth="2.75"
      strokeOpacity="0.92"
    />
    <path
      d="M22 36C22 27.5 29.5 20.5 40 20C39.5 30.5 32.5 38 22 36Z"
      className="fill-sage"
    />
    <path
      d="M24 35.5C28 32 33 28 38.5 22"
      className="stroke-forest"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <circle cx="44" cy="18" r="4.5" className="fill-tangerine-soft" />
  </svg>
);

export const BrandMark: React.FC<BrandMarkProps> = ({
  size = "md",
  showTagline = false,
  className,
}) => {
  const iconSizes = {
    sm: "h-8 w-8",
    md: "h-9 w-9",
    lg: "h-11 w-11",
  };
  const textSizes = {
    sm: "text-base",
    md: "text-lg",
    lg: "text-xl",
  };

  return (
    <div className={clsx("inline-flex items-center gap-2.5", className)}>
      <BrandIcon className={iconSizes[size]} />
      <div className="flex flex-col leading-none">
        <span className={clsx("font-display font-semibold tracking-tight text-foreground", textSizes[size])}>
          NutriChat<span className="text-tangerine dark:text-tangerine-soft">.</span>
        </span>
        {showTagline && (
          <span className="text-[10px] font-medium tracking-wider uppercase text-muted-foreground mt-0.5">
            Food Intelligence
          </span>
        )}
      </div>
    </div>
  );
};
