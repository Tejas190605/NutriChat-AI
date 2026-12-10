import React from "react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "destructive";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", isLoading, children, disabled, ...props }, ref) => {
    const baseStyles =
      "inline-flex items-center justify-center font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 rounded-xl active:scale-[0.98] cursor-pointer";

    const variants = {
      primary:
        "bg-primary hover:opacity-92 text-primary-foreground shadow-soft",
      secondary:
        "bg-secondary hover:bg-secondary/80 text-secondary-foreground border border-border",
      outline:
        "border border-border bg-card/60 hover:bg-secondary text-foreground",
      ghost:
        "hover:bg-secondary/80 text-muted-foreground hover:text-foreground",
      destructive:
        "bg-destructive hover:opacity-90 text-destructive-foreground shadow-soft",
    };

    const sizes = {
      sm: "h-9 px-3.5 text-xs min-h-[36px]",
      md: "h-10 px-4.5 text-sm min-h-[40px]",
      lg: "h-12 px-6 text-sm min-h-[48px]",
    };

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={twMerge(clsx(baseStyles, variants[variant], sizes[size], className))}
        {...props}
      >
        {isLoading ? (
          <span className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
        ) : null}
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";
