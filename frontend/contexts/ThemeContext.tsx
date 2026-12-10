"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

type Theme = "light" | "dark" | "system";
type MotionPref = "system" | "normal" | "reduce";

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  resolvedTheme: "light" | "dark";
  motionPref: MotionPref;
  setMotionPref: (pref: MotionPref) => void;
  prefersReducedMotion: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>("light");
  const [resolvedTheme, setResolvedTheme] = useState<"light" | "dark">("light");
  const [motionPref, setMotionPrefState] = useState<MotionPref>("system");
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("nutrichat_theme_v2") as Theme | null;
    if (savedTheme === "light" || savedTheme === "dark" || savedTheme === "system") {
      setThemeState(savedTheme);
    }
    const savedMotion = localStorage.getItem("nutrichat_motion_v2") as MotionPref | null;
    if (savedMotion === "system" || savedMotion === "normal" || savedMotion === "reduce") {
      setMotionPrefState(savedMotion);
    }
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove("light", "dark");

    let currentResolved: "light" | "dark" = "light";
    if (theme === "system") {
      currentResolved = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    } else {
      currentResolved = theme;
    }

    root.classList.add(currentResolved);
    setResolvedTheme(currentResolved);
  }, [theme]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => {
      const reduced = motionPref === "reduce" || (motionPref === "system" && mq.matches);
      setPrefersReducedMotion(reduced);
      document.documentElement.setAttribute("data-reduce-motion", reduced ? "true" : "false");
    };
    syncMotion();
    mq.addEventListener("change", syncMotion);
    return () => mq.removeEventListener("change", syncMotion);
  }, [motionPref]);

  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme);
    localStorage.setItem("nutrichat_theme_v2", newTheme);
  };

  const setMotionPref = (pref: MotionPref) => {
    setMotionPrefState(pref);
    localStorage.setItem("nutrichat_motion_v2", pref);
  };

  return (
    <ThemeContext.Provider
      value={{ theme, setTheme, resolvedTheme, motionPref, setMotionPref, prefersReducedMotion }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
