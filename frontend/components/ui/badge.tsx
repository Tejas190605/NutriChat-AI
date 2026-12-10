import React from "react";
import { clsx } from "clsx";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "success" | "warning" | "error" | "info" | "neutral";
}

export const Badge: React.FC<BadgeProps> = ({ variant = "neutral", className, children, ...props }) => {
  const variants = {
    success:
      "bg-sage-soft text-forest border-sage dark:bg-[#203D31] dark:text-[#9FD08D] dark:border-[#345B4B]",
    warning:
      "bg-lemon/60 text-[#734A0E] border-[#E5CE70] dark:bg-[#3A2D19] dark:text-[#F2D27A] dark:border-[#5D4622]",
    error:
      "bg-destructive/10 text-destructive border-destructive/30",
    info:
      "bg-[#E3F1F4] text-[#1A5D6C] border-[#B7DDE5] dark:bg-[#19333A] dark:text-[#7BC4D4] dark:border-[#2C535E]",
    neutral:
      "bg-secondary text-secondary-foreground border-border",
  };

  return (
    <span
      className={clsx(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border transition-colors",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
};
