"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, CheckCircle2, GitCompare, Info } from "lucide-react";
import { NUTRITION_SCENARIOS } from "@/lib/demo-nutrition-data";
import { computeMacroEnergyShare, round1 } from "@/lib/nutrition-engine";
import { FoodImage } from "@/components/ui/FoodImage";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AnimatedCounter } from "@/components/motion/MotionPrimitives";
import { useNutritionState } from "@/contexts/NutritionStateContext";
import { useNotification } from "@/contexts/NotificationContext";

export default function ScenarioDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { selectedDate, addMeal } = useNutritionState();
  const { addToast } = useNotification();

  const scenario =
    NUTRITION_SCENARIOS.find((s) => s.id.toLowerCase() === String(params?.id || "").toLowerCase()) ||
    NUTRITION_SCENARIOS[0];

  const [multiplier, setMultiplier] = useState(1);

  const scaled = useMemo(() => {
    return {
      calories: Math.round(scenario.calories * multiplier),
      protein: round1(scenario.protein_g * multiplier),
      carbs: round1(scenario.carbs_g * multiplier),
      fat: round1(scenario.fat_g * multiplier),
      fiber: round1(scenario.fiber_g * multiplier),
    };
  }, [scenario, multiplier]);

  const share = useMemo(
    () => computeMacroEnergyShare(scaled.protein, scaled.carbs, scaled.fat),
    [scaled]
  );

  const related = NUTRITION_SCENARIOS.filter(
    (s) => s.id !== scenario.id && (s.category === scenario.category || s.meal_type === scenario.meal_type)
  ).slice(0, 3);

  const handleLogModified = async () => {
    await addMeal({
      dayKey: selectedDate,
      meal_name: multiplier === 1 ? scenario.title : `${scenario.title} (${multiplier}x)`,
      meal_type: scenario.meal_type,
      timestamp: new Date().toISOString(),
      calories: scaled.calories,
      protein: scaled.protein,
      carbs: scaled.carbs,
      fat: scaled.fat,
      fiber: scaled.fiber,
      source: scenario.source,
      provenance: "demo_fixture",
      scenarioId: scenario.id,
      imageUrl: scenario.imageUrl,
    });
    addToast({
      type: "success",
      title: "Scenario logged to diary",
      description: `Added ${scaled.calories} kcal to ${selectedDate}.`,
    });
    router.push("/diary");
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <Link
        href="/meal-lab"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Meal Lab
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 editorial-card overflow-hidden">
          <FoodImage src={scenario.imageUrl} alt={scenario.title} className="aspect-[4/3] w-full" />
          <div className="p-5 space-y-3">
            <div className="flex flex-wrap gap-1.5">
              <Badge variant="neutral">{scenario.id}</Badge>
              <Badge variant="success">{scenario.category}</Badge>
              {scenario.dietaryTags.map((t) => (
                <Badge key={t} variant="info">
                  {t}
                </Badge>
              ))}
            </div>
            <h1 className="font-display text-2xl font-semibold text-foreground">
              {scenario.title}
            </h1>
            <p className="text-xs leading-relaxed text-muted-foreground">{scenario.description}</p>
            <div className="rounded-xl bg-secondary/70 p-3 text-xs text-muted-foreground flex items-start gap-2">
              <Info className="h-4 w-4 text-primary shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-foreground">Assumptions</p>
                <p>{scenario.assumptions}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-5">
          <div className="editorial-card p-6 space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-semibold text-foreground">
                Scale Portion &amp; Inspect Nutrition
              </h2>
              <span className="text-xs font-semibold tabular-nums text-primary">{multiplier}x serving</span>
            </div>

            <div className="space-y-2">
              <input
                type="range"
                min={0.5}
                max={2.5}
                step={0.25}
                value={multiplier}
                onChange={(e) => setMultiplier(Number(e.target.value))}
                aria-label="Portion multiplier"
                className="w-full accent-forest dark:accent-sage cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-muted-foreground tabular-nums">
                <span>0.5x</span>
                <span>1.0x (Standard)</span>
                <span>1.5x</span>
                <span>2.0x</span>
                <span>2.5x</span>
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

            <div className="space-y-1.5">
              <div className="flex justify-between text-[11px] text-muted-foreground tabular-nums">
                <span>Macro energy contribution</span>
                <span>
                  P {share.proteinPct}% · C {share.carbsPct}% · F {share.fatPct}%
                </span>
              </div>
              <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-secondary">
                <div style={{ width: `${share.proteinPct}%`, backgroundColor: "var(--nutrient-protein)" }} />
                <div style={{ width: `${share.carbsPct}%`, backgroundColor: "var(--nutrient-carbs)" }} />
                <div style={{ width: `${share.fatPct}%`, backgroundColor: "var(--nutrient-fat)" }} />
              </div>
            </div>

            <div className="space-y-2 border-t border-border pt-4">
              <p className="text-xs font-semibold text-foreground">Constituent Foods</p>
              {scenario.items.map((it) => (
                <div
                  key={it.name}
                  className="flex items-center justify-between text-xs rounded-xl bg-secondary/50 px-3 py-2"
                >
                  <span>
                    {it.name} <span className="text-muted-foreground">({it.serving} × {multiplier})</span>
                  </span>
                  <span className="font-semibold tabular-nums">
                    {Math.round(it.calories * multiplier)} kcal
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Button onClick={handleLogModified} className="gap-2">
                <CheckCircle2 className="h-4 w-4" /> Add to Diary ({selectedDate})
              </Button>
              <Link href={`/compare?a=${scenario.id}`}>
                <Button variant="outline" className="gap-2">
                  <GitCompare className="h-4 w-4" /> Compare Scenario
                </Button>
              </Link>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="font-display text-lg font-semibold text-foreground">Related Scenarios</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {related.map((r) => (
                <Link
                  key={r.id}
                  href={`/meal-lab/${r.id}`}
                  className="editorial-card p-3 space-y-1.5 hover:bg-secondary/60 transition-colors"
                >
                  <p className="text-[11px] font-semibold text-primary">{r.id}</p>
                  <p className="text-xs font-semibold text-foreground line-clamp-2">{r.title}</p>
                  <p className="text-[11px] text-muted-foreground tabular-nums">{r.calories} kcal</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
