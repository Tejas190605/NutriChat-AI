"use client";

import React from "react";
import { useTheme } from "@/contexts/ThemeContext";
import { Sun, Moon, Laptop } from "lucide-react";
import { clsx } from "clsx";

export const ThemeToggle: React.FC = () => {
  const { theme, setTheme } = useTheme();

  return (
    <div
      className="inline-flex items-center gap-0.5 rounded-xl border border-border bg-secondary/70 p-1"
      role="group"
      aria-label="Theme preference"
    >
      <button
        type="button"
        onClick={() => setTheme("light")}
        className={clsx(
          "p-1.5 rounded-lg transition-colors cursor-pointer",
          theme === "light"
            ? "bg-card text-tangerine shadow-subtle"
            : "text-muted-foreground hover:text-foreground"
        )}
        title="Light Theme"
        aria-label="Light Theme"
        aria-pressed={theme === "light"}
      >
        <Sun className="h-3.5 w-3.5" />
      </button>
      <button
        type="button"
        onClick={() => setTheme("dark")}
        className={clsx(
          "p-1.5 rounded-lg transition-colors cursor-pointer",
          theme === "dark"
            ? "bg-card text-sage shadow-subtle"
            : "text-muted-foreground hover:text-foreground"
        )}
        title="Dark Forest Theme"
        aria-label="Dark Forest Theme"
        aria-pressed={theme === "dark"}
      >
        <Moon className="h-3.5 w-3.5" />
      </button>
      <button
        type="button"
        onClick={() => setTheme("system")}
        className={clsx(
          "p-1.5 rounded-lg transition-colors cursor-pointer",
          theme === "system"
            ? "bg-card text-foreground shadow-subtle"
            : "text-muted-foreground hover:text-foreground"
        )}
        title="System Preference"
        aria-label="System Preference"
        aria-pressed={theme === "system"}
      >
        <Laptop className="h-3.5 w-3.5" />
      </button>
    </div>
  );
};
