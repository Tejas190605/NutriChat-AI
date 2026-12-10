"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Copy, Save, Trash2 } from "lucide-react";
import { useNutritionState } from "@/contexts/NutritionStateContext";
import { useNotification } from "@/contexts/NotificationContext";
import { getImageForMeal } from "@/lib/demo-nutrition-data";
import { computeMacroEnergyShare, round1 } from "@/lib/nutrition-engine";
import { FoodImage } from "@/components/ui/FoodImage";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/empty-state";

export default function MealDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { allMeals, updateMeal, deleteMeal, duplicateMealToDay, selectedDate } = useNutritionState();
  const { addToast } = useNotification();

  const decodedId = decodeURIComponent(String(params?.id || ""));
  const meal = allMeals.find((m) => m.id === decodedId);

  const [scale, setScale] = useState(1);

  const scaled = useMemo(() => {
    if (!meal) return null;
    return {
      calories: Math.round(meal.calories * scale),
      protein: round1(meal.protein * scale),
      carbs: round1(meal.carbs * scale),
      fat: round1(meal.fat * scale),
      fiber: meal.fiber !== null ? round1(meal.fiber * scale) : null,
    };
  }, [meal, scale]);

  if (!meal || !scaled) {
    return (
      <div className="max-w-xl mx-auto py-12 space-y-4">
        <EmptyState
          title="Meal entry not found"
          description="This meal may have been deleted or belongs to a reset demo session."
          actionLabel="Return to Diary"
          onAction={() => router.push("/diary")}
        />
      </div>
    );
  }

  const share = computeMacroEnergyShare(scaled.protein, scaled.carbs, scaled.fat);

  const handleApplyScale = () => {
    updateMeal(meal.id, {
      calories: scaled.calories,
      protein: scaled.protein,
      carbs: scaled.carbs,
      fat: scaled.fat,
      fiber: scaled.fiber,
    });
    setScale(1);
    addToast({
      type: "success",
      title: "Portion updated",
      description: `Updated ${meal.meal_name} to ${scaled.calories} kcal.`,
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Link
        href="/diary"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Food Diary
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        <div className="md:col-span-5 editorial-card overflow-hidden">
          <FoodImage
            src={meal.imageUrl || getImageForMeal(meal.meal_name, meal.meal_type)}
            alt={meal.meal_name}
            className="aspect-[4/3] w-full"
          />
          <div className="p-5 space-y-2">
            <div className="flex gap-2">
              <Badge variant="neutral" className="capitalize">{meal.meal_type}</Badge>
              <Badge variant="info">{meal.dayKey}</Badge>
            </div>
            <h1 className="font-display text-2xl font-semibold text-foreground">{meal.meal_name}</h1>
            {meal.notes && <p className="text-xs text-muted-foreground">Note: {meal.notes}</p>}
          </div>
        </div>

        <div className="md:col-span-7 editorial-card p-6 space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-semibold">Nutrition &amp; Portion Scaling</h2>
            <span className="text-xs font-semibold text-primary tabular-nums">{scale}x</span>
          </div>

          <input
            type="range"
            min={0.5}
            max={2}
            step={0.25}
            value={scale}
            onChange={(e) => setScale(Number(e.target.value))}
            aria-label="Scale meal portion"
            className="w-full accent-forest dark:accent-sage cursor-pointer"
          />

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center tabular-nums">
            <div className="rounded-xl bg-secondary/75 p-3">
              <p className="text-[11px] text-muted-foreground">Calories</p>
              <p className="font-display text-xl font-semibold text-tangerine">{scaled.calories}</p>
            </div>
            <div className="rounded-xl bg-secondary/75 p-3">
              <p className="text-[11px] text-muted-foreground">Protein</p>
              <p className="font-display text-xl font-semibold">{scaled.protein}g</p>
            </div>
            <div className="rounded-xl bg-secondary/75 p-3">
              <p className="text-[11px] text-muted-foreground">Carbs</p>
              <p className="font-display text-xl font-semibold">{scaled.carbs}g</p>
            </div>
            <div className="rounded-xl bg-secondary/75 p-3">
              <p className="text-[11px] text-muted-foreground">Fat</p>
              <p className="font-display text-xl font-semibold">{scaled.fat}g</p>
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between text-[11px] text-muted-foreground tabular-nums">
              <span>Energy split</span>
              <span>P {share.proteinPct}% · C {share.carbsPct}% · F {share.fatPct}%</span>
            </div>
            <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-secondary">
              <div style={{ width: `${share.proteinPct}%`, backgroundColor: "var(--nutrient-protein)" }} />
              <div style={{ width: `${share.carbsPct}%`, backgroundColor: "var(--nutrient-carbs)" }} />
              <div style={{ width: `${share.fatPct}%`, backgroundColor: "var(--nutrient-fat)" }} />
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5 pt-2 border-t border-border">
            {scale !== 1 && (
              <Button onClick={handleApplyScale} className="gap-1.5">
                <Save className="h-4 w-4" /> Apply {scale}x Portion
              </Button>
            )}
            <Button
              variant="outline"
              onClick={() => {
                duplicateMealToDay(meal.id, selectedDate);
                addToast({ type: "success", title: "Meal duplicated", description: `Added copy to ${selectedDate}.` });
              }}
              className="gap-1.5"
            >
              <Copy className="h-4 w-4" /> Duplicate to {selectedDate}
            </Button>
            <Button
              variant="ghost"
              onClick={() => {
                deleteMeal(meal.id);
                addToast({ type: "info", title: "Meal removed", description: "Diary updated." });
                router.push("/diary");
              }}
              className="gap-1.5 text-destructive hover:bg-destructive/10"
            >
              <Trash2 className="h-4 w-4" /> Delete
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
