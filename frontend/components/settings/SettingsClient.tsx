"use client";

import React from "react";
import Link from "next/link";
import { RotateCcw, ShieldCheck, Sliders, Sparkles } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";
import { useNutritionState } from "@/contexts/NutritionStateContext";
import { useNotification } from "@/contexts/NotificationContext";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Button } from "@/components/ui/button";
import { DemoDisclosure } from "@/components/ui/DemoDisclosure";
import { clsx } from "clsx";

export const SettingsClient: React.FC = () => {
  const { motionPref, setMotionPref, prefersReducedMotion } = useTheme();
  const { isDemoMode, resetDemo } = useNutritionState();
  const { addToast } = useNotification();

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="space-y-1.5">
        <DemoDisclosure variant={isDemoMode ? "demo" : "insights"} />
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-foreground">
          Application Settings
        </h1>
        <p className="text-xs sm:text-sm text-muted-foreground">
          Control visual theme, reduced-motion accessibility, local demo persistence, and privacy
          links.
        </p>
      </div>

      {/* Appearance & Motion */}
      <div className="editorial-card p-6 space-y-5">
        <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <Sliders className="h-4 w-4 text-primary" /> Appearance &amp; Accessibility
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-3 border-b border-border">
          <div>
            <p className="text-sm font-semibold text-foreground">Color Theme</p>
            <p className="text-xs text-muted-foreground">
              Light Warm Ivory (editorial default), Midnight Forest dark mode, or OS system sync.
            </p>
          </div>
          <ThemeToggle />
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-2">
          <div>
            <p className="text-sm font-semibold text-foreground">Motion &amp; Animations</p>
            <p className="text-xs text-muted-foreground">
              Respects OS <code>prefers-reduced-motion</code> ({prefersReducedMotion ? "Currently Reduced" : "Standard"}).
            </p>
          </div>
          <div className="inline-flex rounded-xl border border-border bg-secondary/70 p-1 gap-1 self-start">
            {(
              [
                { id: "system", label: "System" },
                { id: "normal", label: "Standard" },
                { id: "reduce", label: "Reduced" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setMotionPref(opt.id)}
                className={clsx(
                  "rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer transition-colors",
                  motionPref === opt.id
                    ? "bg-card text-foreground shadow-subtle"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Profile & Targets Shortcuts */}
      <div className="editorial-card p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="text-sm font-semibold text-foreground flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-primary" /> Personal Preferences &amp; Goals
          </p>
          <p className="text-xs text-muted-foreground">
            Edit voluntary dietary preferences, units, or daily macro reference targets.
          </p>
        </div>
        <div className="flex gap-2">
          <Link href="/profile">
            <Button variant="outline" size="sm">Preferences</Button>
          </Link>
          <Link href="/goals">
            <Button size="sm">Edit Targets</Button>
          </Link>
        </div>
      </div>

      {/* Demo Data & Privacy */}
      <div className="editorial-card p-6 space-y-4">
        <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <ShieldCheck className="h-4 w-4 text-primary" /> Data Controls &amp; Privacy
        </div>

        <p className="text-xs leading-relaxed text-muted-foreground">
          Guest Demo edits are stored strictly in this browser&apos;s localStorage and remain isolated
          from authenticated user accounts. API credentials are never sent to the browser.
        </p>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-border">
          <div className="flex gap-4 text-xs">
            <Link href="/privacy" className="text-primary hover:underline">Privacy Policy</Link>
            <Link href="/terms" className="text-primary hover:underline">Terms of Service</Link>
            <Link href="/data-deletion" className="text-primary hover:underline">Data Deletion</Link>
          </div>
          {isDemoMode && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                resetDemo();
                addToast({
                  type: "info",
                  title: "Demo data reset",
                  description: "Restored original 30-day dataset and default preferences.",
                });
              }}
              className="gap-1.5"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset Local Demo Data
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};
