"use client";

import React, { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowLeftRight, AlertCircle } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { BASE_FOOD_RECORDS, NUTRITION_SCENARIOS } from "@/lib/demo-nutrition-data";
import { round1 } from "@/lib/nutrition-engine";
import { useNutritionState } from "@/contexts/NutritionStateContext";
import { FoodImage } from "@/components/ui/FoodImage";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DemoDisclosure } from "@/components/ui/DemoDisclosure";
import { clsx } from "clsx";

type CompareMode = "meals" | "foods" | "days";

export const CompareWorkspace: React.FC = () => {
  const searchParams = useSearchParams();
  const initialScenario = searchParams.get("a") || NUTRITION_SCENARIOS[0].id;
  const initialFood = searchParams.get("foodA") || BASE_FOOD_RECORDS[5].id;

  const { availableDays, getMealsForDay } = useNutritionState();

  const [mode, setMode] = useState<CompareMode>(searchParams.get("foodA") ? "foods" : "meals");

  // Scenarios / Meals state
  const [scAId, setScAId] = useState(initialScenario);
  const [scBId, setScBId] = useState(
    initialScenario === NUTRITION_SCENARIOS[9].id ? NUTRITION_SCENARIOS[0].id : NUTRITION_SCENARIOS[9].id
  );

  // Foods state
  const [foodAId, setFoodAId] = useState(initialFood);
  const [foodBId, setFoodBId] = useState(
    initialFood === BASE_FOOD_RECORDS[7].id ? BASE_FOOD_RECORDS[3].id : BASE_FOOD_RECORDS[7].id
  );
  const [foodBasis, setFoodBasis] = useState<"serving" | "100g">("serving");

  // Days state
  const [dayA, setDayA] = useState(availableDays[0] || "");
  const [dayB, setDayB] = useState(availableDays[1] || availableDays[0] || "");

  const handleSwap = () => {
    if (mode === "meals") {
      setScAId(scBId);
      setScBId(scAId);
    } else if (mode === "foods") {
      setFoodAId(foodBId);
      setFoodBId(foodAId);
    } else {
      setDayA(dayB);
      setDayB(dayA);
    }
  };

  const scA = NUTRITION_SCENARIOS.find((s) => s.id === scAId) || NUTRITION_SCENARIOS[0];
  const scB = NUTRITION_SCENARIOS.find((s) => s.id === scBId) || NUTRITION_SCENARIOS[9];

  const fA = BASE_FOOD_RECORDS.find((f) => f.id === foodAId) || BASE_FOOD_RECORDS[0];
  const fB = BASE_FOOD_RECORDS.find((f) => f.id === foodBId) || BASE_FOOD_RECORDS[1];

  const left = useMemo(() => {
    if (mode === "meals") {
      return {
        title: scA.title,
        sub: `${scA.id} · ${scA.category} (Per scenario serving)`,
        image: scA.imageUrl,
        calories: scA.calories,
        protein: scA.protein_g,
        carbs: scA.carbs_g,
        fat: scA.fat_g,
        fiber: scA.fiber_g,
      };
    }
    if (mode === "foods") {
      const mult = foodBasis === "100g" ? 100 / Math.max(1, fA.baseGrams) : 1;
      return {
        title: fA.name,
        sub: foodBasis === "100g" ? "Per 100g normalized" : `Per serving (${fA.serving})`,
        image: fA.imageUrl,
        calories: Math.round(fA.calories * mult),
        protein: round1(fA.protein_g * mult),
        carbs: round1(fA.carbs_g * mult),
        fat: round1(fA.fat_g * mult),
        fiber: round1(fA.fiber_g * mult),
      };
    }
    const list = getMealsForDay(dayA);
    return {
      title: dayA,
      sub: `${list.length} meals logged`,
      image: list[0]?.imageUrl || "/media/foods/dal-rice.webp",
      calories: Math.round(list.reduce((s, m) => s + m.calories, 0)),
      protein: round1(list.reduce((s, m) => s + m.protein, 0)),
      carbs: round1(list.reduce((s, m) => s + m.carbs, 0)),
      fat: round1(list.reduce((s, m) => s + m.fat, 0)),
      fiber: round1(list.reduce((s, m) => s + (m.fiber ?? 0), 0)),
    };
  }, [mode, scA, fA, foodBasis, dayA, getMealsForDay]);

  const right = useMemo(() => {
    if (mode === "meals") {
      return {
        title: scB.title,
        sub: `${scB.id} · ${scB.category} (Per scenario serving)`,
        image: scB.imageUrl,
        calories: scB.calories,
        protein: scB.protein_g,
        carbs: scB.carbs_g,
        fat: scB.fat_g,
        fiber: scB.fiber_g,
      };
    }
    if (mode === "foods") {
      const mult = foodBasis === "100g" ? 100 / Math.max(1, fB.baseGrams) : 1;
      return {
        title: fB.name,
        sub: foodBasis === "100g" ? "Per 100g normalized" : `Per serving (${fB.serving})`,
        image: fB.imageUrl,
        calories: Math.round(fB.calories * mult),
        protein: round1(fB.protein_g * mult),
        carbs: round1(fB.carbs_g * mult),
        fat: round1(fB.fat_g * mult),
        fiber: round1(fB.fiber_g * mult),
      };
    }
    const list = getMealsForDay(dayB);
    return {
      title: dayB,
      sub: `${list.length} meals logged`,
      image: list[0]?.imageUrl || "/media/foods/dal-rice.webp",
      calories: Math.round(list.reduce((s, m) => s + m.calories, 0)),
      protein: round1(list.reduce((s, m) => s + m.protein, 0)),
      carbs: round1(list.reduce((s, m) => s + m.carbs, 0)),
      fat: round1(list.reduce((s, m) => s + m.fat, 0)),
      fiber: round1(list.reduce((s, m) => s + (m.fiber ?? 0), 0)),
    };
  }, [mode, scB, fB, foodBasis, dayB, getMealsForDay]);

  const sameItem =
    (mode === "meals" && scAId === scBId) ||
    (mode === "foods" && foodAId === foodBId) ||
    (mode === "days" && dayA === dayB);

  const chartData = [
    { metric: "Protein (g)", Left: left.protein, Right: right.protein },
    { metric: "Carbs (g)", Left: left.carbs, Right: right.carbs },
    { metric: "Fat (g)", Left: left.fat, Right: right.fat },
    { metric: "Fiber (g)", Left: left.fiber, Right: right.fiber },
  ];

  const tradeoffSummary = useMemo(() => {
    const calDiff = left.calories - right.calories;
    const protDiff = round1(left.protein - right.protein);
    const fiberDiff = round1(left.fiber - right.fiber);
    const parts: string[] = [];
    if (calDiff !== 0) {
      parts.push(
        `${left.title} supplies ${Math.abs(calDiff)} kcal ${calDiff > 0 ? "more" : "fewer"} energy than ${right.title}.`
      );
    }
    if (protDiff !== 0) {
      parts.push(
        `Protein differs by ${Math.abs(protDiff)}g (${protDiff > 0 ? "higher on left" : "higher on right"}).`
      );
    }
    if (fiberDiff !== 0) {
      parts.push(
        `Dietary fiber differs by ${Math.abs(fiberDiff)}g (${fiberDiff > 0 ? "higher on left" : "higher on right"}).`
      );
    }
    return parts.length > 0
      ? parts.join(" ")
      : "Both selections have identical estimated nutritional profiles.";
  }, [left, right]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <DemoDisclosure variant="demo" />
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-foreground">
            Compare Meals, Foods &amp; Days
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl">
            Inspect nutritional trade-offs neutrally — per serving, per 100g, or across full diary
            days.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-xl border border-border bg-card p-1 gap-1">
            {(
              [
                { id: "meals", label: "Meals / Scenarios" },
                { id: "foods", label: "Foods" },
                { id: "days", label: "Diary Days" },
              ] as const
            ).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setMode(m.id)}
                className={clsx(
                  "rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
                  mode === m.id
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {m.label}
              </button>
            ))}
          </div>

          {mode === "foods" && (
            <div className="inline-flex rounded-xl border border-border bg-card p-1 gap-1">
              <button
                type="button"
                onClick={() => setFoodBasis("serving")}
                className={clsx(
                  "rounded-lg px-2.5 py-1.5 text-xs font-semibold cursor-pointer",
                  foodBasis === "serving" ? "bg-secondary text-foreground" : "text-muted-foreground"
                )}
              >
                Per Serving
              </button>
              <button
                type="button"
                onClick={() => setFoodBasis("100g")}
                className={clsx(
                  "rounded-lg px-2.5 py-1.5 text-xs font-semibold cursor-pointer",
                  foodBasis === "100g" ? "bg-secondary text-foreground" : "text-muted-foreground"
                )}
              >
                Per 100g
              </button>
            </div>
          )}

          <Button variant="outline" size="sm" onClick={handleSwap} className="gap-1.5">
            <ArrowLeftRight className="h-3.5 w-3.5" /> Swap
          </Button>
        </div>
      </div>

      {/* Selector Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="editorial-card p-4 space-y-2">
          <label className="text-xs font-semibold text-muted-foreground">Selection A</label>
          {mode === "meals" && (
            <select
              aria-label="Comparison Selection A"
              value={scAId}
              onChange={(e) => setScAId(e.target.value)}
              className="h-10 w-full rounded-xl border border-input bg-card px-3 text-xs font-medium"
            >
              {NUTRITION_SCENARIOS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.id} — {s.title}
                </option>
              ))}
            </select>
          )}
          {mode === "foods" && (
            <select
              aria-label="Food Selection A"
              value={foodAId}
              onChange={(e) => setFoodAId(e.target.value)}
              className="h-10 w-full rounded-xl border border-input bg-card px-3 text-xs font-medium"
            >
              {BASE_FOOD_RECORDS.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.name} ({f.serving})
                </option>
              ))}
            </select>
          )}
          {mode === "days" && (
            <select
              aria-label="Day Selection A"
              value={dayA}
              onChange={(e) => setDayA(e.target.value)}
              className="h-10 w-full rounded-xl border border-input bg-card px-3 text-xs font-medium tabular-nums"
            >
              {availableDays.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          )}
        </div>

        <div className="editorial-card p-4 space-y-2">
          <label className="text-xs font-semibold text-muted-foreground">Selection B</label>
          {mode === "meals" && (
            <select
              aria-label="Comparison Selection B"
              value={scBId}
              onChange={(e) => setScBId(e.target.value)}
              className="h-10 w-full rounded-xl border border-input bg-card px-3 text-xs font-medium"
            >
              {NUTRITION_SCENARIOS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.id} — {s.title}
                </option>
              ))}
            </select>
          )}
          {mode === "foods" && (
            <select
              aria-label="Food Selection B"
              value={foodBId}
              onChange={(e) => setFoodBId(e.target.value)}
              className="h-10 w-full rounded-xl border border-input bg-card px-3 text-xs font-medium"
            >
              {BASE_FOOD_RECORDS.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.name} ({f.serving})
                </option>
              ))}
            </select>
          )}
          {mode === "days" && (
            <select
              aria-label="Day Selection B"
              value={dayB}
              onChange={(e) => setDayB(e.target.value)}
              className="h-10 w-full rounded-xl border border-input bg-card px-3 text-xs font-medium tabular-nums"
            >
              {availableDays.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          )}
        </div>
      </div>

      {sameItem && (
        <div className="rounded-xl border border-border bg-lemon/40 px-4 py-2.5 text-xs text-foreground flex items-center gap-2">
          <AlertCircle className="h-4 w-4 text-tangerine shrink-0" />
          You are currently comparing the same item with itself — pick a different item in Selection B to see trade-offs.
        </div>
      )}

      {/* Side-by-Side Visual Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {[
          { side: left, badge: "Option A" },
          { side: right, badge: "Option B" },
        ].map(({ side, badge }) => (
          <div key={badge} className="editorial-card overflow-hidden">
            <FoodImage src={side.image} alt={side.title} className="h-44 w-full" />
            <div className="p-5 space-y-3">
              <div className="flex items-center justify-between">
                <Badge variant="neutral">{badge}</Badge>
                <span className="font-display text-2xl font-semibold text-tangerine tabular-nums">
                  {side.calories} kcal
                </span>
              </div>
              <h2 className="font-display text-xl font-semibold text-foreground">{side.title}</h2>
              <p className="text-xs text-muted-foreground">{side.sub}</p>
              <div className="grid grid-cols-4 gap-2 pt-2 border-t border-border text-center text-xs tabular-nums">
                <div>
                  <p className="text-[11px] text-muted-foreground">Protein</p>
                  <p className="font-semibold">{side.protein}g</p>
                </div>
                <div>
                  <p className="text-[11px] text-muted-foreground">Carbs</p>
                  <p className="font-semibold">{side.carbs}g</p>
                </div>
                <div>
                  <p className="text-[11px] text-muted-foreground">Fat</p>
                  <p className="font-semibold">{side.fat}g</p>
                </div>
                <div>
                  <p className="text-[11px] text-muted-foreground">Fiber</p>
                  <p className="font-semibold">{side.fiber}g</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Macro Comparison Chart + Neutral Trade-Off Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 editorial-card p-5 space-y-3">
          <h3 className="font-display text-lg font-semibold">Macro Comparison (grams)</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(120,130,115,0.2)" />
                <XAxis dataKey="metric" tick={{ fontSize: 11 }} />
                <YAxis domain={[0, "auto"]} tick={{ fontSize: 11 }} />
                <Tooltip />
                <Legend />
                <Bar dataKey="Left" name={left.title.slice(0, 22)} fill="#183E32" radius={[6, 6, 0, 0]} />
                <Bar dataKey="Right" name={right.title.slice(0, 22)} fill="#F49A55" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-5 editorial-card p-6 flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <Badge variant="info">Neutral Comparison Summary</Badge>
            <h3 className="font-display text-xl font-semibold text-foreground">
              Nutritional Trade-Offs
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground">{tradeoffSummary}</p>
          </div>
          <p className="text-[11px] text-muted-foreground border-t border-border pt-3">
            Higher or lower calories or macros are neither inherently good nor bad — the right
            choice depends on your meal timing, satiety, and personal targets.
          </p>
        </div>
      </div>
    </div>
  );
};
