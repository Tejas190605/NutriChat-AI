"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Camera,
  ChevronRight,
  Compass,
  Droplets,
  FlaskConical,
  GitCompare,
  Minus,
  Plus,
  RotateCcw,
  Sparkles,
  Utensils,
} from "lucide-react";
import { useNutritionState } from "@/contexts/NutritionStateContext";
import { useNotification } from "@/contexts/NotificationContext";
import { NutritionRing } from "@/components/ui/NutritionRing";
import { FoodImage } from "@/components/ui/FoodImage";
import { Button } from "@/components/ui/button";
import { DemoDisclosure } from "@/components/ui/DemoDisclosure";
import { Dialog } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { DemoMealEntry, getImageForMeal } from "@/lib/demo-nutrition-data";
import { clsx } from "clsx";

const MEAL_SLOTS: Array<{ key: DemoMealEntry["meal_type"]; label: string }> = [
  { key: "breakfast", label: "Breakfast" },
  { key: "lunch", label: "Lunch" },
  { key: "snack", label: "Snacks" },
  { key: "dinner", label: "Dinner" },
];

const TOUR_STEPS = [
  { title: "1. Explore Today's Orbit", desc: "Inspect your layered calorie & macro orbit, hydration gauge, and today's plates.", href: "/dashboard?demo=1" },
  { title: "2. Analyze a Sample Meal", desc: "Open the Optical Meal Scanner and inspect a pre-annotated Thali, Dosa, Poha, or Salmon Bowl.", href: "/scan" },
  { title: "3. Adjust Portions & Oil", desc: "Slide gram weights or cooking oil teaspoons and watch nutrition totals shift live.", href: "/scan" },
  { title: "4. Save to Diary", desc: "Confirm your reviewed meal to update Today, Diary, and Analytics simultaneously.", href: "/diary" },
  { title: "5. Assemble in Portion Lab", desc: "Visually compose ingredients across chapatis, rice, paneer, eggs, and vegetables.", href: "/meal-lab" },
  { title: "6. Explore 12+ Analytics Charts", desc: "Switch 7d, 14d, and 30d filters across intake curves, consistency heatmaps, and tables.", href: "/analytics" },
  { title: "7. Compare Plates or Days", desc: "Compare two dishes per serving or per 100g with neutral nutritional trade-offs.", href: "/compare" },
  { title: "8. Try WhatsApp Simulator", desc: "Step through the interactive 7-stage conversational meal logging phone thread.", href: "/whatsapp" },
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

  const [focusMetric, setFocusMetric] = useState<"calories" | "protein" | "carbs" | "fat">("calories");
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
      return "No meals logged for this date yet. Snap a photo in Scanner or tap + Add in any meal slot below.";
    }
    const protGap = Math.round(activeProfile.proteinTarget - totals.protein);
    const calDiff = activeProfile.calorieTarget - totals.calories;
    if (protGap > 20) {
      return `Logged ${totals.protein}g protein across ${dayMeals.length} meals so far — ~${protGap}g room toward your ${activeProfile.proteinTarget}g target.`;
    }
    if (Math.abs(calDiff) <= 180) {
      return `Today's logged intake (${totals.calories.toLocaleString()} kcal) aligns closely with your ${activeProfile.calorieTarget.toLocaleString()} kcal target.`;
    }
    if (calDiff < -180) {
      return `Logged energy sits ${Math.abs(calDiff)} kcal above your ${activeProfile.calorieTarget.toLocaleString()} kcal target (${dayMeals[0]?.meal_name || "recent entries"}).`;
    }
    return `Logged ${totals.calories.toLocaleString()} kcal across ${dayMeals.length} entries with ${totals.fiber}g fiber today.`;
  }, [dayMeals, activeProfile, totals]);

  const orbitReadout = useMemo(() => {
    if (focusMetric === "protein") {
      return {
        label: "Protein Logged",
        value: `${Math.round(totals.protein)}g`,
        sub: `of ${activeProfile.proteinTarget}g target`,
      };
    }
    if (focusMetric === "carbs") {
      return {
        label: "Carbohydrates",
        value: `${Math.round(totals.carbs)}g`,
        sub: `of ${activeProfile.carbsTarget}g target`,
      };
    }
    if (focusMetric === "fat") {
      return {
        label: "Dietary Fats",
        value: `${Math.round(totals.fat)}g`,
        sub: `of ${activeProfile.fatTarget}g target`,
      };
    }
    return { label: undefined, value: undefined, sub: undefined };
  }, [focusMetric, totals, activeProfile]);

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
      description: `${newName.trim()} added to ${addModalSlot} (${selectedDate}).`,
    });
    setAddModalSlot(null);
    setNewName("");
  };

  const maxWeeklyCal = Math.max(activeProfile.calorieTarget, ...weeklyBars.map((b) => b.calories), 1);

  return (
    <div className="space-y-8">
      {/* Greeting Header & Controls */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <DemoDisclosure variant={isDemoMode ? "demo" : backendSynced ? "insights" : "demo"} />
            <span className="font-mono text-[11px] text-muted-foreground tabular-nums">
              {selectedDate} · {activeProfile.goalLabel}
            </span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-normal text-foreground tracking-tight">
            Today, {preferences.displayName || "Guest Demo"}
          </h1>
        </div>

        <div className="flex flex-wrap lg:flex-nowrap items-center gap-2 shrink-0">
          {isDemoMode && (
            <select
              aria-label="Switch demo profile"
              value={selectedProfileId}
              onChange={(e) => setSelectedProfileId(e.target.value)}
              className="h-9 max-w-[205px] rounded-full border border-border bg-card px-3 text-xs font-medium text-foreground focus:border-ring focus:outline-none cursor-pointer"
            >
              {profiles.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          )}
          <Button
            variant="outline"
            size="sm"
            onClick={() => setTourOpen(true)}
            className="gap-1.5 rounded-full whitespace-nowrap"
          >
            <Compass className="h-3.5 w-3.5" /> 60s Tour
          </Button>
          {isDemoMode && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setResetConfirmOpen(true)}
              className="gap-1.5 rounded-full text-muted-foreground whitespace-nowrap"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset
            </Button>
          )}
          <Link href="/scan">
            <Button
              size="sm"
              className="gap-1.5 rounded-full bg-[#D96B27] hover:bg-[#c35d1e] text-white whitespace-nowrap"
            >
              <Camera className="h-3.5 w-3.5" /> Scan Meal
            </Button>
          </Link>
        </div>
      </div>

      {/* BAND 1: OBSIDIAN BOTANICAL ORBIT CANVAS */}
      <section
        aria-label="Daily Nutrition Orbit"
        className="rounded-[28px] bg-[#0F211B] text-[#FAF9F5] border border-[#1E3B30] p-6 sm:p-8 shadow-elevated"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Interactive Segmented Orbit */}
          <div className="lg:col-span-5 flex flex-col items-center gap-4">
            <NutritionRing
              consumed={totals.calories}
              target={activeProfile.calorieTarget}
              proteinPct={totals.protein / Math.max(1, activeProfile.proteinTarget)}
              carbsPct={totals.carbs / Math.max(1, activeProfile.carbsTarget)}
              fatPct={totals.fat / Math.max(1, activeProfile.fatTarget)}
              size={224}
              darkSurface
              activeMetric={focusMetric}
              activeLabel={orbitReadout.label}
              activeValue={orbitReadout.value}
              activeSub={orbitReadout.sub}
            />
            <div className="inline-flex rounded-full bg-white/10 p-1 gap-1">
              {(["calories", "protein", "carbs", "fat"] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setFocusMetric(m)}
                  className={clsx(
                    "rounded-full px-3 py-1 text-[11px] font-medium capitalize transition-colors cursor-pointer",
                    focusMetric === m
                      ? "bg-[#FAF9F5] text-[#0F211B] font-semibold"
                      : "text-white/75 hover:text-white"
                  )}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          {/* Right Narrative + Macro Tracks + Hydration */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9AD18B]">
                Daily Synthesis · {dayMeals.length} Meals Logged
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-normal text-white mt-1.5 leading-snug">
                {dailyInsight}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 pt-2 border-t border-white/12">
              {[
                {
                  label: "Protein",
                  val: totals.protein,
                  target: activeProfile.proteinTarget,
                  color: "#9AD18B",
                },
                {
                  label: "Carbohydrates",
                  val: totals.carbs,
                  target: activeProfile.carbsTarget,
                  color: "#F2E6A5",
                },
                {
                  label: "Fat",
                  val: totals.fat,
                  target: activeProfile.fatTarget,
                  color: "#B9AFE7",
                },
                {
                  label: "Dietary Fiber",
                  val: totals.fiber,
                  target: activeProfile.fiberTarget,
                  color: "#7BC4D4",
                },
              ].map((m) => {
                const pct = Math.min(100, Math.round((m.val / Math.max(1, m.target)) * 100));
                return (
                  <div key={m.label} className="space-y-1.5">
                    <div className="flex items-baseline justify-between text-xs">
                      <span className="text-white/75 font-medium">{m.label}</span>
                      <span className="font-mono tabular-nums text-white">
                        {m.val} <span className="text-white/50">/ {m.target}g</span>
                      </span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{ width: `${pct}%`, backgroundColor: m.color }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Integrated Hydration Controls */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-white/12">
              <div className="flex items-center gap-2.5">
                <Droplets className="h-4 w-4 text-[#7BC4D4]" />
                <span className="text-xs text-white/80">Hydration</span>
                <strong className="font-mono text-sm tabular-nums text-white">
                  {hydrationMl.toLocaleString()}
                </strong>
                <span className="font-mono text-xs text-white/50">
                  / {activeProfile.hydrationTargetMl.toLocaleString()} ml
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setHydrationMl(Math.max(0, hydrationMl - 250))}
                  aria-label="Subtract 250ml hydration"
                  className="h-8 w-8 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10 cursor-pointer"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setHydrationMl(hydrationMl + 250)}
                  aria-label="Add 250ml hydration"
                  className="h-8 rounded-full bg-[#7BC4D4] text-[#0F211B] px-3.5 text-xs font-semibold flex items-center gap-1 hover:opacity-90 cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" /> 250 ml
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Collapsible Guided Tour Prompt */}
      {!tourCompleted && (
        <div className="rounded-2xl border border-border bg-secondary/50 px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 text-xs">
            <Sparkles className="h-4 w-4 text-[#D96B27]" />
            <span>
              <strong className="text-foreground">60-Second Guided Tour:</strong>{" "}
              <span className="text-muted-foreground">
                Inspect sample plates, scale roti &amp; oil grams live, and watch charts react.
              </span>
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Button size="sm" variant="outline" onClick={() => setTourOpen(true)} className="rounded-full">
              Start Tour
            </Button>
            <button
              type="button"
              onClick={() => setTourCompleted(true)}
              className="text-xs text-muted-foreground hover:text-foreground px-2 cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        </div>
      )}

      {/* BAND 2: ASYMMETRIC JOURNAL & 7-DAY RHYTHM */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Editorial Meal Journal Timeline */}
        <section className="lg:col-span-7 space-y-5">
          <div className="flex items-center justify-between border-b border-border pb-3">
            <h2 className="font-display text-2xl font-normal text-foreground">
              Today&apos;s Plate Log
            </h2>
            <Link href="/diary" className="text-xs font-semibold text-primary hover:underline flex items-center gap-1">
              Open Full Diary <ChevronRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="space-y-6">
            {MEAL_SLOTS.map((slot) => {
              const slotMeals = dayMeals.filter((m) => m.meal_type === slot.key);
              return (
                <div key={slot.key} className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                      {slot.label}
                    </span>
                    <button
                      type="button"
                      onClick={() => setAddModalSlot(slot.key)}
                      className="text-xs font-medium text-primary hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5" /> Add
                    </button>
                  </div>

                  {slotMeals.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-border px-4 py-3 text-xs text-muted-foreground flex items-center justify-between">
                      <span>No {slot.label.toLowerCase()} recorded for {selectedDate}</span>
                      <Link href="/scan" className="font-semibold text-foreground hover:underline">
                        Scan Plate &rarr;
                      </Link>
                    </div>
                  ) : (
                    <div className="rounded-2xl border border-border bg-card divide-y divide-border/70 overflow-hidden">
                      {slotMeals.map((meal) => (
                        <Link
                          key={meal.id}
                          href={`/meals/${encodeURIComponent(meal.id)}`}
                          className="flex items-center gap-4 p-3.5 hover:bg-secondary/45 transition-colors group"
                        >
                          <FoodImage
                            src={meal.imageUrl || getImageForMeal(meal.meal_name, meal.meal_type)}
                            alt={meal.meal_name}
                            className="h-14 w-18 shrink-0 rounded-xl aspect-[4/3]"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-semibold text-foreground truncate group-hover:text-primary transition-colors">
                              {meal.meal_name}
                            </p>
                            <p className="font-mono text-[11px] text-muted-foreground tabular-nums mt-0.5">
                              P {meal.protein}g · C {meal.carbs}g · F {meal.fat}g
                            </p>
                          </div>
                          <div className="text-right shrink-0">
                            <span className="font-display text-lg text-foreground tabular-nums">
                              {meal.calories}
                            </span>
                            <span className="block font-mono text-[10px] text-muted-foreground">kcal</span>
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

        {/* Right: 7-Day Rhythm + Direct Workspaces */}
        <aside className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl border border-border bg-card p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                  Weekly Energy Cadence
                </p>
                <h3 className="font-display text-xl font-normal text-foreground mt-0.5">
                  7-Day Rhythm
                </h3>
              </div>
              <Link href="/analytics" className="text-xs font-semibold text-primary hover:underline">
                12 Charts &rarr;
              </Link>
            </div>

            <div className="grid grid-cols-7 gap-2 items-end h-36 pt-3">
              {weeklyBars.map((bar) => {
                const heightPct = Math.max(8, Math.round((bar.calories / maxWeeklyCal) * 100));
                const isSelected = bar.dayKey === selectedDate;
                return (
                  <button
                    key={bar.dayKey}
                    type="button"
                    onClick={() => setSelectedDate(bar.dayKey)}
                    title={`${bar.dayKey}: ${bar.calories} kcal`}
                    className="flex flex-col items-center justify-end h-full gap-1.5 group cursor-pointer"
                  >
                    <span className="font-mono text-[9px] text-muted-foreground tabular-nums">
                      {bar.calories > 0 ? bar.calories : "—"}
                    </span>
                    <div className="w-full max-w-[24px] flex-1 flex items-end">
                      <div
                        className={clsx(
                          "w-full rounded-t-md transition-all",
                          isSelected
                            ? "bg-[#D96B27]"
                            : "bg-[#183E32]/25 dark:bg-[#9AD18B]/30 group-hover:bg-[#183E32]/55"
                        )}
                        style={{ height: `${heightPct}%` }}
                      />
                    </div>
                    <span
                      className={clsx(
                        "font-mono text-[10px] tabular-nums",
                        isSelected ? "font-bold text-foreground" : "text-muted-foreground"
                      )}
                    >
                      {bar.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Direct Workspace Shortcuts */}
          <div className="rounded-2xl border border-border bg-secondary/40 p-5 space-y-2.5">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
              Continue Exploring
            </p>
            <Link
              href="/meal-lab"
              className="flex items-center justify-between rounded-xl bg-card border border-border p-3.5 hover:border-primary/40 transition-colors"
            >
              <div className="flex items-center gap-3">
                <FlaskConical className="h-4 w-4 text-[#D96B27]" />
                <div>
                  <p className="text-xs font-semibold text-foreground">Portion Lab &amp; 25 Scenarios</p>
                  <p className="text-[11px] text-muted-foreground">Test chapati, rice &amp; oil shifts</p>
                </div>
              </div>
              <ChevronRight className="h-4 w-4 text-muted-foreground" />
            </Link>
            <Link
              href="/foods"
              className="flex items-center justify-between rounded-xl bg-card border border-border p-3.5 hover:border-primary/40 transition-colors"
            >
              <div className="flex items-center gap-3">
                <Utensils className="h-4 w-4 text-[#186A4D]" />
                <div>
                  <p className="text-xs font-semibold text-foreground">Food Explorer (30 Base Foods)</p>
                  <p className="text-[11px] text-muted-foreground">Browse verified culinary imagery</p>
                </div>
              </div>
              <ChevronRight className="h-4 w-4 text-muted-foreground" />
            </Link>
            <Link
              href="/compare"
              className="flex items-center justify-between rounded-xl bg-card border border-border p-3.5 hover:border-primary/40 transition-colors"
            >
              <div className="flex items-center gap-3">
                <GitCompare className="h-4 w-4 text-[#6E5BB5]" />
                <div>
                  <p className="text-xs font-semibold text-foreground">Meal &amp; Day Comparison</p>
                  <p className="text-[11px] text-muted-foreground">Compare servings or 100g density</p>
                </div>
              </div>
              <ChevronRight className="h-4 w-4 text-muted-foreground" />
            </Link>
          </div>
        </aside>
      </div>

      {/* Slot Quick Add Dialog */}
      <Dialog
        isOpen={addModalSlot !== null}
        onClose={() => setAddModalSlot(null)}
        title={`Add to ${addModalSlot || "Diary"}`}
      >
        <form onSubmit={handleQuickSlotAdd} className="space-y-4">
          <Input
            label="Meal Description"
            placeholder="e.g., Paneer Bhurji & 2 Phulkas"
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
              label="Carbohydrates (g)"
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
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setAddModalSlot(null)}>
              Cancel
            </Button>
            <Button type="submit">Log Meal</Button>
          </div>
        </form>
      </Dialog>

      {/* Guided Tour Dialog */}
      <Dialog isOpen={tourOpen} onClose={() => setTourOpen(false)} title="60-Second Product Walkthrough">
        <div className="space-y-2.5 max-h-[65vh] overflow-y-auto pr-1">
          {TOUR_STEPS.map((step) => (
            <Link
              key={step.title}
              href={step.href}
              onClick={() => {
                setTourCompleted(true);
                setTourOpen(false);
              }}
              className="flex items-start justify-between gap-3 rounded-xl border border-border bg-card p-3 hover:bg-secondary/60 transition-colors"
            >
              <div>
                <p className="text-xs font-semibold text-foreground">{step.title}</p>
                <p className="text-[11px] text-muted-foreground mt-0.5">{step.desc}</p>
              </div>
              <ChevronRight className="h-4 w-4 text-muted-foreground shrink-0 mt-0.5" />
            </Link>
          ))}
        </div>
      </Dialog>

      {/* Reset Demo Dialog */}
      <Dialog isOpen={resetConfirmOpen} onClose={() => setResetConfirmOpen(false)} title="Reset Guest Demo?">
        <div className="space-y-4">
          <p className="text-xs text-muted-foreground leading-relaxed">
            This clears locally added meals, portion changes, planner edits, and hydration updates, restoring the original 30-day synthetic dataset.
          </p>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setResetConfirmOpen(false)}>Cancel</Button>
            <Button
              onClick={() => {
                resetDemo();
                setResetConfirmOpen(false);
                addToast({ type: "info", title: "Demo restored", description: "Original fixtures restored." });
              }}
            >
              Reset Demo
            </Button>
          </div>
        </div>
      </Dialog>
    </div>
  );
};
