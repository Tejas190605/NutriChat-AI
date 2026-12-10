"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, CheckCircle2, GitCompare, Heart } from "lucide-react";
import { BASE_FOOD_RECORDS, FOOD_REFERENCE_ITEMS } from "@/lib/demo-nutrition-data";
import { convertHouseholdUnitToGrams, HouseholdUnit, round1 } from "@/lib/nutrition-engine";
import { FoodImage } from "@/components/ui/FoodImage";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AnimatedCounter } from "@/components/motion/MotionPrimitives";
import { useNutritionState } from "@/contexts/NutritionStateContext";
import { useNotification } from "@/contexts/NotificationContext";
import { clsx } from "clsx";

export default function FoodDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { selectedDate, addMeal, favoriteFoodIds, toggleFavoriteFood, markFoodViewed } =
    useNutritionState();
  const { addToast } = useNotification();

  const rawId = String(params?.id || "");
  const food =
    BASE_FOOD_RECORDS.find((b) => b.id.toLowerCase() === rawId.toLowerCase()) ||
    FOOD_REFERENCE_ITEMS.find((f) => f.id.toLowerCase() === rawId.toLowerCase()) ||
    BASE_FOOD_RECORDS[0];

  useEffect(() => {
    markFoodViewed(food.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [food.id]);

  const [grams, setGrams] = useState(food.baseGrams);
  const [unit, setUnit] = useState<HouseholdUnit>("g");
  const [qty, setQty] = useState<number>(food.baseGrams);

  const scaled = useMemo(() => {
    const ratio = food.baseGrams > 0 ? grams / food.baseGrams : 1;
    return {
      calories: Math.round(food.calories * ratio),
      protein: round1(food.protein_g * ratio),
      carbs: round1(food.carbs_g * ratio),
      fat: round1(food.fat_g * ratio),
      fiber: round1(food.fiber_g * ratio),
    };
  }, [food, grams]);

  const isFav = favoriteFoodIds.includes(food.id);
  const related = BASE_FOOD_RECORDS.filter(
    (b) => b.id !== food.id && b.category === food.category
  ).slice(0, 3);

  const handleUnitChange = (nextUnit: HouseholdUnit, nextQty: number) => {
    setUnit(nextUnit);
    setQty(nextQty);
    const converted = convertHouseholdUnitToGrams(nextUnit, nextQty, food.unitWeights || {});
    if (converted !== null) {
      setGrams(converted);
    }
  };

  const handleLog = async () => {
    await addMeal({
      dayKey: selectedDate,
      meal_name: `${food.name} (${grams}g)`,
      meal_type: "snack",
      timestamp: new Date().toISOString(),
      calories: scaled.calories,
      protein: scaled.protein,
      carbs: scaled.carbs,
      fat: scaled.fat,
      fiber: scaled.fiber,
      source: "manual",
      provenance: "database",
      imageUrl: food.imageUrl,
    });
    addToast({
      type: "success",
      title: "Added to diary",
      description: `${food.name} (${grams}g · ${scaled.calories} kcal) saved.`,
    });
    router.push("/diary");
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <Link
        href="/foods"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Food Explorer
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 editorial-card overflow-hidden">
          <FoodImage src={food.imageUrl} alt={food.name} className="aspect-[4/3] w-full" />
          <div className="p-5 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex gap-1.5">
                <Badge variant="neutral">{food.category}</Badge>
                <Badge variant="info">{food.cuisine}</Badge>
              </div>
              <button
                type="button"
                onClick={() => toggleFavoriteFood(food.id)}
                className="inline-flex items-center gap-1 text-xs font-semibold text-foreground cursor-pointer"
              >
                <Heart className={clsx("h-4 w-4", isFav && "fill-tangerine text-tangerine")} />
                {isFav ? "Saved" : "Favorite"}
              </button>
            </div>
            <h1 className="font-display text-2xl font-semibold text-foreground">{food.name}</h1>
            <p className="text-xs text-muted-foreground">
              Reference serving: {food.serving} ({food.baseGrams}g)
            </p>
            <p className="text-[11px] text-muted-foreground">Source: {food.referenceSource}</p>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-5">
          <div className="editorial-card p-6 space-y-5">
            <h2 className="font-display text-xl font-semibold text-foreground">
              Interactive Portion Scaling
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
              <div className="sm:col-span-6 space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">Weight slider</span>
                  <span className="font-semibold tabular-nums">{grams} g</span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={Math.max(400, food.baseGrams * 3)}
                  step={5}
                  value={grams}
                  onChange={(e) => {
                    const g = Number(e.target.value);
                    setGrams(g);
                    setUnit("g");
                    setQty(g);
                  }}
                  aria-label="Portion weight in grams"
                  className="w-full accent-forest dark:accent-sage cursor-pointer"
                />
              </div>

              <div className="sm:col-span-3">
                <label className="text-xs font-semibold text-foreground block mb-1">Qty</label>
                <input
                  type="number"
                  min={0.25}
                  step={0.25}
                  value={qty}
                  onChange={(e) => handleUnitChange(unit, Number(e.target.value) || 0)}
                  className="h-10 w-full rounded-xl border border-input bg-card px-3 text-sm tabular-nums"
                />
              </div>

              <div className="sm:col-span-3">
                <label className="text-xs font-semibold text-foreground block mb-1">Unit</label>
                <select
                  value={unit}
                  onChange={(e) =>
                    handleUnitChange(
                      e.target.value as HouseholdUnit,
                      e.target.value === "g" ? grams : 1
                    )
                  }
                  className="h-10 w-full rounded-xl border border-input bg-card px-3 text-sm"
                >
                  {food.supportedUnits.map((u) => (
                    <option key={u} value={u}>
                      {u}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 text-center">
              <div className="rounded-xl bg-secondary/75 p-3">
                <p className="text-[11px] text-muted-foreground">Calories</p>
                <p className="font-display text-xl font-semibold text-tangerine">
                  <AnimatedCounter value={scaled.calories} />
                </p>
              </div>
              <div className="rounded-xl bg-secondary/75 p-3">
                <p className="text-[11px] text-muted-foreground">Protein</p>
                <p className="font-display text-xl font-semibold">
                  <AnimatedCounter value={scaled.protein} decimals={1} suffix="g" />
                </p>
              </div>
              <div className="rounded-xl bg-secondary/75 p-3">
                <p className="text-[11px] text-muted-foreground">Carbs</p>
                <p className="font-display text-xl font-semibold">
                  <AnimatedCounter value={scaled.carbs} decimals={1} suffix="g" />
                </p>
              </div>
              <div className="rounded-xl bg-secondary/75 p-3">
                <p className="text-[11px] text-muted-foreground">Fat</p>
                <p className="font-display text-xl font-semibold">
                  <AnimatedCounter value={scaled.fat} decimals={1} suffix="g" />
                </p>
              </div>
              <div className="rounded-xl bg-secondary/75 p-3 col-span-2 sm:col-span-1">
                <p className="text-[11px] text-muted-foreground">Fiber</p>
                <p className="font-display text-xl font-semibold">
                  <AnimatedCounter value={scaled.fiber} decimals={1} suffix="g" />
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <Button onClick={handleLog} className="gap-2">
                <CheckCircle2 className="h-4 w-4" /> Log to Diary ({selectedDate})
              </Button>
              <Link href={`/compare?foodA=${food.id}`}>
                <Button variant="outline" className="gap-2">
                  <GitCompare className="h-4 w-4" /> Compare Food
                </Button>
              </Link>
            </div>
          </div>

          {related.length > 0 && (
            <div className="space-y-3">
              <h3 className="font-display text-lg font-semibold text-foreground">
                Related {food.category}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {related.map((r) => (
                  <Link
                    key={r.id}
                    href={`/foods/${r.id}`}
                    className="editorial-card p-3 space-y-1 hover:bg-secondary/60 transition-colors"
                  >
                    <p className="text-xs font-semibold text-foreground">{r.name}</p>
                    <p className="text-[11px] text-muted-foreground tabular-nums">
                      {r.calories} kcal · {r.serving}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
