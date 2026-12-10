"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Camera,
  ChevronRight,
  Compass,
  Droplets,
  FlaskConical,
  Minus,
  Plus,
  RotateCcw,
  Sparkles,
  Utensils,
} from "lucide-react";
import { useNutritionState } from "@/contexts/NutritionStateContext";
import { useNotification } from "@/contexts/NotificationContext";
import { NutritionRing } from "@/components/ui/NutritionRing";
import { MacroBar } from "@/components/ui/MacroProgress";
import { FoodImage } from "@/components/ui/FoodImage";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DemoDisclosure } from "@/components/ui/DemoDisclosure";
import { Dialog } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { FadeIn } from "@/components/motion/MotionPrimitives";
import { DemoMealEntry, getImageForMeal } from "@/lib/demo-nutrition-data";
import { clsx } from "clsx";

const MEAL_SLOTS: Array<{ key: DemoMealEntry["meal_type"]; label: string }> = [
  { key: "breakfast", label: "Breakfast" },
  { key: "lunch", label: "Lunch" },
  { key: "snack", label: "Snacks" },
  { key: "dinner", label: "Dinner" },
];

const TOUR_STEPS = [
  { title: "1. Explore Today's Nutrition", desc: "Review your daily calorie arc, macro bars, and meals grouped by slot.", href: "/dashboard?demo=1" },
  { title: "2. Analyze a Sample Meal", desc: "Open the Meal Scanner and inspect a pre-annotated Indian Thali or Masala Dosa.", href: "/scan" },
  { title: "3. Adjust Portions & Oil", desc: "Slide gram weights or cooking oil assumptions and watch totals update live.", href: "/scan" },
  { title: "4. Save to Diary", desc: "Confirm your reviewed meal to update Today, Diary, and Analytics simultaneously.", href: "/diary" },
  { title: "5. Explore Portion Lab", desc: "Assemble custom combinations of chapatis, rice, paneer, and vegetables.", href: "/meal-lab" },
  { title: "6. Inspect 12+ Analytics Charts", desc: "Switch 7d, 14d, and 30d filters across trends, heatmaps, and breakdowns.", href: "/analytics" },
  { title: "7. Compare Meals or Days", desc: "Compare two dishes per serving or per 100g with neutral trade-offs.", href: "/compare" },
  { title: "8. Try WhatsApp Simulator", desc: "Step through the 7-stage conversational meal logging thread.", href: "/whatsapp" },
];

export const TodayDashboard: React.FC = () => {
  const {
    isDemoMode,
    backendSynced,
    activeProfile,
    profiles,
    selectedProfileId,
    setSelectedProfileId,
    selectedDate,
    setSelectedDate,
    availableDays,
    dayMeals,
    getMealsForDay,
    addMeal,
    hydrationMl,
    setHydrationMl,
    preferences,
    tourCompleted,
    setTourCompleted,
    resetDemo,
  } = useNutritionState();
  const { addToast } = useNotification();

  const [resetConfirmOpen, setResetConfirmOpen] = useState(false);
  const [tourOpen, setTourOpen] = useState(false);
  const [addModalSlot, setAddModalSlot] = useState<DemoMealEntry["meal_type"] | null>(null);
  const [newName, setNewName] = useState("");
  const [newCals, setNewCals] = useState("400");
  const [newProt, setNewProt] = useState("22");
  const [newCarbs, setNewCarbs] = useState("46");
  const [newFat, setNewFat] = useState("13");

  const totals = useMemo(() => {
    return dayMeals.reduce(
      (acc, m) => ({
        calories: acc.calories + m.calories,
        protein: Math.round((acc.protein + m.protein) * 10) / 10,
        carbs: Math.round((acc.carbs + m.carbs) * 10) / 10,
        fat: Math.round((acc.fat + m.fat) * 10) / 10,
        fiber: acc.fiber + (m.fiber ?? 0),
      }),
      { calories: 0, protein: 0, carbs: 0, fat: 0, fiber: 0 }
    );
  }, [dayMeals]);

  const weeklyBars = useMemo(() => {
    const last7 = availableDays.slice(0, 7).reverse();
    return last7.map((day) => {
      const sum = getMealsForDay(day).reduce((s, m) => s + m.calories, 0);
      return { dayKey: day, label: day.slice(5), calories: Math.round(sum) };
    });
  }, [availableDays, getMealsForDay]);

  const dailyInsight = useMemo(() => {
    if (dayMeals.length === 0) {
      return "No meals logged for this date yet. Scan a meal photo or use Quick Log to start building today's summary.";
    }
    const protGap = Math.round(activeProfile.proteinTarget - totals.protein);
    const calDiff = activeProfile.calorieTarget - totals.calories;
    if (protGap > 20) {
      return `Logged ${totals.protein}g protein across ${dayMeals.length} meals so far — roughly ${protGap}g below your ${activeProfile.proteinTarget}g target.`;
    }
    if (Math.abs(calDiff) <= 180) {
      return `Today's logged energy (${totals.calories.toLocaleString()} kcal) sits closely around your ${activeProfile.calorieTarget.toLocaleString()} kcal target with ${totals.protein}g protein.`;
    }
    if (calDiff < -180) {
      return `Today's logged intake is ${Math.abs(calDiff)} kcal above your ${activeProfile.calorieTarget.toLocaleString()} kcal target — driven by ${dayMeals[0]?.meal_name || "recent meals"}.`;
    }
    return `You have logged ${totals.calories.toLocaleString()} kcal (${dayMeals.length} entries) with ${totals.fiber}g fiber today.`;
  }, [dayMeals, activeProfile, totals]);

  const handleQuickSlotAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !addModalSlot) return;
    await addMeal({
      dayKey: selectedDate,
      meal_name: newName.trim(),
      meal_type: addModalSlot,
      timestamp: new Date().toISOString(),
      calories: Math.max(0, Number(newCals) || 0),
      protein: Math.max(0, Number(newProt) || 0),
      carbs: Math.max(0, Number(newCarbs) || 0),
      fat: Math.max(0, Number(newFat) || 0),
      fiber: null,
      source: "manual",
      provenance: "user_entered",
      imageUrl: getImageForMeal(newName.trim(), addModalSlot),
    });
    addToast({
      type: "success",
      title: "Meal logged",
      description: `Added ${newName.trim()} to ${addModalSlot}.`,
    });
    setAddModalSlot(null);
    setNewName("");
  };

  const maxWeeklyBar = Math.max(
    activeProfile.calorieTarget * 1.1,
    ...weeklyBars.map((b) => b.calories),
    100
  );

  return (
    <div className="space-y-6">
      {/* Header & Controls */}
      <FadeIn>
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <DemoDisclosure
                variant={isDemoMode ? "demo" : "insights"}
                text={
                  backendSynced
                    ? "Live account synced · estimates only"
                    : "Guest Demo Workspace · 30-day synthetic history · estimates only"
                }
              />
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-foreground">
              Today, {preferences.displayName}
            </h1>
            <p className="text-xs text-muted-foreground">
              Active target: <strong className="text-foreground">{activeProfile.goalLabel}</strong>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {isDemoMode && (
              <select
                aria-label="Choose synthetic profile"
                value={selectedProfileId}
                onChange={(e) => setSelectedProfileId(e.target.value)}
                className="h-9 max-w-full rounded-xl border border-input bg-card px-3 text-xs font-medium text-foreground"
              >
                {profiles.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
            )}

            <select
              aria-label="Choose diary day"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="sm:hidden h-9 rounded-xl border border-input bg-card px-3 text-xs font-medium text-foreground tabular-nums"
            >
              {availableDays.slice(0, 30).map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>

            <Link href="/scan">
              <Button size="sm" className="gap-1.5">
                <Camera className="h-4 w-4" /> Scan Meal
              </Button>
            </Link>

            <Button
              variant="outline"
              size="sm"
              onClick={() => setTourOpen(true)}
              className="gap-1.5"
            >
              <Compass className="h-3.5 w-3.5" /> {tourCompleted ? "Tour" : "60s Product Tour"}
            </Button>

            {isDemoMode && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setResetConfirmOpen(true)}
                className="gap-1.5"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Reset Demo
              </Button>
            )}
          </div>
        </div>
      </FadeIn>

      {/* Hero Nutrition Summary Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-8 editorial-card p-6 flex flex-col sm:flex-row items-center gap-7">
          <div className="shrink-0">
            <NutritionRing consumed={totals.calories} target={activeProfile.calorieTarget} />
          </div>

          <div className="flex-1 w-full space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-semibold text-foreground">
                Macronutrient Balance
              </h2>
              <Link href="/goals" className="text-xs font-semibold text-primary hover:underline">
                Adjust targets
              </Link>
            </div>

            <div className="space-y-3">
              <MacroBar
                label="Protein"
                current={totals.protein}
                target={activeProfile.proteinTarget}
                colorVar="var(--nutrient-protein)"
              />
              <MacroBar
                label="Carbohydrates"
                current={totals.carbs}
                target={activeProfile.carbsTarget}
                colorVar="var(--nutrient-carbs)"
              />
              <MacroBar
                label="Dietary Fat"
                current={totals.fat}
                target={activeProfile.fatTarget}
                colorVar="var(--nutrient-fat)"
              />
              <MacroBar
                label="Dietary Fiber"
                current={totals.fiber}
                target={activeProfile.fiberTarget}
                colorVar="var(--nutrient-fiber)"
                sublabel="estimated"
              />
            </div>
          </div>
        </div>

        {/* Hydration + Daily Insight Column */}
        <div className="lg:col-span-4 flex flex-col gap-5">
          <div className="editorial-card p-5 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Droplets className="h-4 w-4" style={{ color: "var(--nutrient-hydration)" }} />
                <h3 className="text-sm font-semibold text-foreground">Hydration</h3>
              </div>
              <span className="text-xs font-semibold tabular-nums text-foreground">
                {hydrationMl} / {activeProfile.hydrationTargetMl} ml
              </span>
            </div>
            <div className="h-2 w-full rounded-full bg-secondary overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: `${Math.min(100, Math.round((hydrationMl / activeProfile.hydrationTargetMl) * 100))}%`,
                  backgroundColor: "var(--nutrient-hydration)",
                }}
              />
            </div>
            <div className="flex items-center justify-between gap-2 pt-1">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setHydrationMl(hydrationMl - 250)}
                aria-label="Subtract 250 ml water"
              >
                <Minus className="h-3.5 w-3.5" />
              </Button>
              <span className="text-[11px] text-muted-foreground">250 ml glass increments</span>
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={() => setHydrationMl(hydrationMl + 250)}
                className="gap-1"
              >
                <Plus className="h-3.5 w-3.5" /> 250ml
              </Button>
            </div>
          </div>

          <div className="editorial-card p-5 flex-1 flex flex-col justify-between space-y-3 bg-sage-soft/40 dark:bg-forest-800">
            <div className="space-y-1.5">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-primary">
                <Sparkles className="h-3.5 w-3.5" /> Daily Observation
              </div>
              <p className="text-xs leading-relaxed text-foreground">{dailyInsight}</p>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-border/70">
              <Link href="/coach" className="text-xs font-semibold text-primary hover:underline">
                Ask NutriChat →
              </Link>
              <Link href="/meal-lab" className="text-xs font-semibold text-muted-foreground hover:text-foreground inline-flex items-center gap-1">
                <FlaskConical className="h-3.5 w-3.5" /> Portion Lab
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Meal Sections: Breakfast, Lunch, Snacks, Dinner */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-display text-2xl font-semibold text-foreground">
              Meals for {selectedDate}
            </h2>
            <p className="text-xs text-muted-foreground">
              {dayMeals.length} entries logged · Click any meal to inspect or scale portions
            </p>
          </div>
          <Link href="/diary">
            <Button variant="outline" size="sm" className="gap-1">
              Full Diary <ChevronRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {MEAL_SLOTS.map((slot) => {
            const slotMeals = dayMeals.filter((m) => m.meal_type === slot.key);
            return (
              <div key={slot.key} className="editorial-card p-4 space-y-3">
                <div className="flex items-center justify-between border-b border-border pb-2.5">
                  <h3 className="text-sm font-semibold text-foreground">{slot.label}</h3>
                  <button
                    type="button"
                    onClick={() => setAddModalSlot(slot.key)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" /> Add
                  </button>
                </div>

                {slotMeals.length === 0 ? (
                  <div className="py-5 text-center text-xs text-muted-foreground space-y-2">
                    <Utensils className="h-5 w-5 mx-auto opacity-50" />
                    <p>No {slot.label.toLowerCase()} logged for this day.</p>
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {slotMeals.map((meal) => (
                      <Link
                        key={meal.id}
                        href={`/meals/${encodeURIComponent(meal.id)}`}
                        className="group flex items-center gap-3 rounded-xl border border-border/80 bg-background/60 p-2.5 hover:bg-secondary/70 transition-colors"
                      >
                        <FoodImage
                          src={meal.imageUrl || getImageForMeal(meal.meal_name, meal.meal_type)}
                          alt={meal.meal_name}
                          className="h-14 w-14 rounded-xl shrink-0"
                          sizes="64px"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-semibold text-foreground truncate">
                            {meal.meal_name}
                          </p>
                          <p className="text-[11px] text-muted-foreground tabular-nums mt-0.5">
                            P {meal.protein}g · C {meal.carbs}g · F {meal.fat}g
                          </p>
                        </div>
                        <div className="text-right shrink-0">
                          <p className="text-sm font-bold text-foreground tabular-nums">
                            {meal.calories}
                          </p>
                          <p className="text-[10px] text-muted-foreground">kcal</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Calm 7-Day Energy Overview */}
      <section className="editorial-card p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-xl font-semibold text-foreground">
              7-Day Intake Snapshot
            </h2>
            <p className="text-xs text-muted-foreground">
              Daily logged estimates relative to your {activeProfile.calorieTarget.toLocaleString()}{" "}
              kcal target
            </p>
          </div>
          <Link href="/analytics">
            <Button variant="outline" size="sm" className="gap-1.5">
              Open 12+ Analytics Charts <ChevronRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-7 gap-2 items-end h-36 pt-4">
          {weeklyBars.map((b) => {
            const heightPct = Math.max(8, Math.round((b.calories / maxWeeklyBar) * 100));
            const isSelected = b.dayKey === selectedDate;
            return (
              <button
                key={b.dayKey}
                type="button"
                onClick={() => setSelectedDate(b.dayKey)}
                className="flex flex-col items-center gap-1.5 h-full justify-end group cursor-pointer"
                aria-label={`Select ${b.dayKey}: ${b.calories} kcal`}
              >
                <span className="text-[10px] font-semibold tabular-nums text-muted-foreground group-hover:text-foreground">
                  {b.calories}
                </span>
                <div className="w-full max-w-[44px] flex-1 flex items-end justify-center">
                  <div
                    className={clsx(
                      "w-full rounded-t-xl transition-all duration-300",
                      isSelected
                        ? "bg-primary"
                        : "bg-sage/75 dark:bg-forest-700 group-hover:bg-primary/75"
                    )}
                    style={{ height: `${heightPct}%` }}
                  />
                </div>
                <span
                  className={clsx(
                    "text-[11px] tabular-nums",
                    isSelected ? "font-bold text-primary" : "text-muted-foreground"
                  )}
                >
                  {b.label}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Quick Slot Add Dialog */}
      <Dialog
        isOpen={!!addModalSlot}
        onClose={() => setAddModalSlot(null)}
        title={`Log ${addModalSlot ? addModalSlot.charAt(0).toUpperCase() + addModalSlot.slice(1) : "Meal"}`}
      >
        <form onSubmit={handleQuickSlotAdd} className="space-y-4">
          <Input
            label="Food or Meal Name"
            placeholder="e.g., Poha with Peanuts"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            required
          />
          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Calories (kcal)"
              type="number"
              min={0}
              value={newCals}
              onChange={(e) => setNewCals(e.target.value)}
              required
            />
            <Input
              label="Protein (g)"
              type="number"
              min={0}
              step="0.1"
              value={newProt}
              onChange={(e) => setNewProt(e.target.value)}
              required
            />
            <Input
              label="Carbs (g)"
              type="number"
              min={0}
              step="0.1"
              value={newCarbs}
              onChange={(e) => setNewCarbs(e.target.value)}
              required
            />
            <Input
              label="Fat (g)"
              type="number"
              min={0}
              step="0.1"
              value={newFat}
              onChange={(e) => setNewFat(e.target.value)}
              required
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => setAddModalSlot(null)}>
              Cancel
            </Button>
            <Button type="submit">Save Entry</Button>
          </div>
        </form>
      </Dialog>

      {/* Reset Demo Confirmation */}
      <Dialog
        isOpen={resetConfirmOpen}
        onClose={() => setResetConfirmOpen(false)}
        title="Reset Guest Demo Workspace?"
      >
        <div className="space-y-4 text-xs text-muted-foreground">
          <p>
            This restores the original 30-day synthetic meal history, default targets, and planned
            meals stored in this browser.
          </p>
          <div className="flex justify-end gap-2">
            <Button variant="outline" size="sm" onClick={() => setResetConfirmOpen(false)}>
              Cancel
            </Button>
            <Button
              size="sm"
              onClick={() => {
                resetDemo();
                setResetConfirmOpen(false);
                addToast({
                  type: "info",
                  title: "Demo reset",
                  description: "Restored original 30-day dataset.",
                });
              }}
            >
              Confirm Reset
            </Button>
          </div>
        </div>
      </Dialog>

      {/* 60-Second Guided Product Tour */}
      <Dialog
        isOpen={tourOpen}
        onClose={() => {
          setTourOpen(false);
          setTourCompleted(true);
        }}
        title="60-Second Interactive Product Tour"
      >
        <div className="space-y-3">
          <p className="text-xs text-muted-foreground">
            Jump to any flagship capability in one click. All demo edits remain local to your
            browser.
          </p>
          <div className="space-y-2 max-h-[55vh] overflow-y-auto pr-1">
            {TOUR_STEPS.map((step) => (
              <Link
                key={step.title}
                href={step.href}
                onClick={() => {
                  setTourCompleted(true);
                  setTourOpen(false);
                }}
                className="flex items-center justify-between gap-3 rounded-xl border border-border bg-secondary/50 p-3 hover:bg-secondary transition-colors"
              >
                <div>
                  <p className="text-xs font-semibold text-foreground">{step.title}</p>
                  <p className="text-[11px] text-muted-foreground">{step.desc}</p>
                </div>
                <Badge variant="neutral">Go</Badge>
              </Link>
            ))}
          </div>
          <div className="flex justify-end pt-2">
            <Button
              size="sm"
              onClick={() => {
                setTourCompleted(true);
                setTourOpen(false);
              }}
            >
              Done
            </Button>
          </div>
        </div>
      </Dialog>
    </div>
  );
};
