"use client";

import React, { useState } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2, User as UserIcon } from "lucide-react";
import { useNutritionState } from "@/contexts/NutritionStateContext";
import { useNotification } from "@/contexts/NotificationContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { clsx } from "clsx";

const CUISINES = ["Indian", "South Indian", "Mediterranean", "East Asian", "Continental"];

export const ProfileOnboardingClient: React.FC = () => {
  const { preferences, updatePreferences, activeProfile } = useNutritionState();
  const { addToast } = useNotification();

  const [step, setStep] = useState(1);
  const [displayName, setDisplayName] = useState(preferences.displayName);
  const [units, setUnits] = useState(preferences.units);
  const [dietary, setDietary] = useState(preferences.dietaryPreference);
  const [cuisines, setCuisines] = useState<string[]>(preferences.cuisinePreferences);
  const [activityContext, setActivityContext] = useState(preferences.activityContext);

  const toggleCuisine = (c: string) => {
    setCuisines((prev) => (prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c]));
  };

  const handleComplete = () => {
    updatePreferences({
      displayName: displayName.trim() || "Guest Demo",
      units,
      dietaryPreference: dietary,
      cuisinePreferences: cuisines,
      activityContext,
      onboardingCompleted: true,
    });
    addToast({
      type: "success",
      title: "Preferences saved",
      description: "Updated your workspace personalization settings.",
    });
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="space-y-1.5">
        <Badge variant="neutral">Voluntary Preferences</Badge>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-foreground">
          Personal Preferences &amp; Guided Setup
        </h1>
        <p className="text-xs sm:text-sm text-muted-foreground">
          All fields are optional. Sensitive health details are never required to explore NutriChat.
        </p>
      </div>

      {/* Stepper Header */}
      <div className="editorial-card p-4">
        <div className="flex items-center justify-between text-xs font-semibold mb-2">
          <span>Step {step} of 3</span>
          <span className="text-muted-foreground">
            {step === 1 ? "Identity & Units" : step === 2 ? "Dietary & Cuisines" : "Review & Save"}
          </span>
        </div>
        <div className="h-2 w-full rounded-full bg-secondary overflow-hidden">
          <div
            className="h-full rounded-full bg-primary transition-all duration-300"
            style={{ width: `${(step / 3) * 100}%` }}
          />
        </div>
      </div>

      <div className="editorial-card p-6 space-y-5">
        {step === 1 && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <UserIcon className="h-4 w-4 text-primary" /> Display &amp; Measurement Units
            </div>
            <Input
              label="Display Name (optional)"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder="Guest Demo"
            />
            <Select
              label="Preferred Units"
              value={units}
              onChange={(e) => setUnits(e.target.value as typeof units)}
              options={[
                { label: "Metric (g, ml, kg)", value: "metric" },
                { label: "Imperial (oz, fl oz, lb)", value: "imperial" },
              ]}
            />
            <Input
              label="General Activity Context (optional)"
              value={activityContext}
              onChange={(e) => setActivityContext(e.target.value)}
              placeholder="e.g., Walking & 3x/week strength training"
            />
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <Select
              label="Dietary Pattern"
              value={dietary}
              onChange={(e) => setDietary(e.target.value as typeof dietary)}
              options={[
                { label: "Vegetarian", value: "vegetarian" },
                { label: "Eggetarian", value: "eggetarian" },
                { label: "Vegan", value: "vegan" },
                { label: "Pescatarian", value: "pescatarian" },
                { label: "Omnivore", value: "omnivore" },
              ]}
            />
            <div className="space-y-2">
              <label className="text-xs font-semibold text-foreground block">
                Preferred Cuisines
              </label>
              <div className="flex flex-wrap gap-2">
                {CUISINES.map((c) => {
                  const selected = cuisines.includes(c);
                  return (
                    <button
                      key={c}
                      type="button"
                      onClick={() => toggleCuisine(c)}
                      className={clsx(
                        "rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
                        selected
                          ? "bg-primary text-primary-foreground border-primary"
                          : "bg-secondary/60 text-muted-foreground border-border"
                      )}
                    >
                      {c}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-3 text-xs">
            <h2 className="font-display text-xl font-semibold text-foreground">Review Summary</h2>
            <div className="rounded-xl bg-secondary/70 p-4 space-y-2">
              <p><strong>Display Name:</strong> {displayName || "Guest Demo"}</p>
              <p><strong>Units:</strong> {units}</p>
              <p><strong>Dietary Preference:</strong> {dietary}</p>
              <p><strong>Cuisines:</strong> {cuisines.join(", ") || "All"}</p>
              <p><strong>Activity Context:</strong> {activityContext || "Not specified"}</p>
              <p><strong>Active Target Profile:</strong> {activeProfile.goalLabel}</p>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between pt-3 border-t border-border">
          <Button
            type="button"
            variant="outline"
            disabled={step === 1}
            onClick={() => setStep((s) => Math.max(1, s - 1))}
            className="gap-1.5"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back
          </Button>

          <div className="flex gap-2">
            {step < 3 ? (
              <>
                <Button type="button" variant="ghost" onClick={() => setStep(3)}>
                  Skip to Review
                </Button>
                <Button type="button" onClick={() => setStep((s) => Math.min(3, s + 1))} className="gap-1.5">
                  Next <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </>
            ) : (
              <Button type="button" onClick={handleComplete} className="gap-1.5">
                <CheckCircle2 className="h-4 w-4" /> Save Preferences
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
