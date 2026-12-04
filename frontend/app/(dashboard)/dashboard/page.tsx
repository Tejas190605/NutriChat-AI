"use client";

import React, { useEffect, useMemo, useState } from "react";
import { StatsCard } from "@/components/ui/stats-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CalorieTrendChart } from "@/components/charts/CalorieTrendChart";
import { MacroBreakdownChart } from "@/components/charts/MacroBreakdownChart";
import { DataTable, Column } from "@/components/data/DataTable";
import { mealsService } from "@/services/meals.service";
import {
  build30DayMealHistory,
  DemoMealEntry,
  FOOD_REFERENCE_ITEMS,
  NUTRITION_PROFILES,
  NUTRITION_SCENARIOS,
  NutritionScenario,
} from "@/lib/demo-nutrition-data";
import {
  Flame,
  RefreshCw,
  Search,
  Sparkles,
  Scale,
  PlusCircle,
  RotateCcw,
  GitCompare,
  Zap,
  Droplets,
} from "lucide-react";

const STORAGE_KEY = "nutrichat_demo_custom_meals_v1";

export default function DashboardOverviewPage() {
  const baseHistory = useMemo(() => build30DayMealHistory(), []);
  const availableDays = useMemo(
    () => Array.from(new Set(baseHistory.map((m) => m.dayKey))),
    [baseHistory]
  );

  const [selectedProfileId, setSelectedProfileId] = useState(NUTRITION_PROFILES[0].id);
  const [selectedDay, setSelectedDay] = useState<string>(availableDays[0] || new Date().toISOString().slice(0, 10));
  const [compareDay, setCompareDay] = useState<string>(availableDays[1] || availableDays[0]);
  const [customMeals, setCustomMeals] = useState<DemoMealEntry[]>([]);
  const [backendLive, setBackendLive] = useState<boolean>(false);
  const [loading, setLoading] = useState(false);

  // Scenario Explorer controls
  const [scSearch, setScSearch] = useState("");
  const [scCategory, setScCategory] = useState<string>("All");
  const [portionMultiplier, setPortionMultiplier] = useState<number>(1);
  const [selectedScenario, setSelectedScenario] = useState<NutritionScenario>(NUTRITION_SCENARIOS[0]);
  const [compareScenarioA, setCompareScenarioA] = useState<string>(NUTRITION_SCENARIOS[0].id);
  const [compareScenarioB, setCompareScenarioB] = useState<string>(NUTRITION_SCENARIOS[7].id);

  // Food Reference search
  const [foodQuery, setFoodQuery] = useState("");

  useEffect(() => {
    document.cookie = "nutrichat_demo_mode=1; path=/; max-age=86400; SameSite=Lax";
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY);
      if (saved) setCustomMeals(JSON.parse(saved));
    } catch {
      // ignore storage errors
    }

    const probeBackend = async () => {
      try {
        const token = typeof window !== "undefined" ? localStorage.getItem("access_token") : null;
        if (!token) return;
        const rows = await mealsService.getMeals();
        if (Array.isArray(rows)) setBackendLive(true);
      } catch {
        setBackendLive(false);
      }
    };
    void probeBackend();
  }, []);

  const profile = useMemo(
    () => NUTRITION_PROFILES.find((p) => p.id === selectedProfileId) || NUTRITION_PROFILES[0],
    [selectedProfileId]
  );

  const allMeals = useMemo(() => [...customMeals, ...baseHistory], [customMeals, baseHistory]);

  const dayMeals = useMemo(
    () => allMeals.filter((m) => m.dayKey === selectedDay),
    [allMeals, selectedDay]
  );

  const compareDayMeals = useMemo(
    () => allMeals.filter((m) => m.dayKey === compareDay),
    [allMeals, compareDay]
  );

  const summarize = (list: DemoMealEntry[]) => ({
    calories: Math.round(list.reduce((s, m) => s + m.calories, 0)),
    protein: Math.round(list.reduce((s, m) => s + m.protein, 0)),
    carbs: Math.round(list.reduce((s, m) => s + m.carbs, 0)),
    fat: Math.round(list.reduce((s, m) => s + m.fat, 0)),
    fiber: Math.round(list.reduce((s, m) => s + m.fiber, 0)),
  });

  const dayTotals = useMemo(() => summarize(dayMeals), [dayMeals]);
  const compareDayTotals = useMemo(() => summarize(compareDayMeals), [compareDayMeals]);

  const trendData = useMemo(() => {
    const last7 = availableDays.slice(0, 7).reverse();
    return last7.map((dk) => {
      const sum = allMeals.filter((m) => m.dayKey === dk).reduce((acc, m) => acc + m.calories, 0);
      return { day: dk.slice(5), calories: Math.round(sum) };
    });
  }, [availableDays, allMeals]);

  const filteredScenarios = useMemo(() => {
    return NUTRITION_SCENARIOS.filter((s) => {
      const catOk = scCategory === "All" || s.category === scCategory;
      const q = scSearch.trim().toLowerCase();
      const qOk =
        !q ||
        s.title.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [scCategory, scSearch]);

  const filteredFoods = useMemo(() => {
    const q = foodQuery.trim().toLowerCase();
    return FOOD_REFERENCE_ITEMS.filter(
      (f) => !q || f.name.toLowerCase().includes(q) || f.category.toLowerCase().includes(q)
    ).slice(0, 12);
  }, [foodQuery]);

  const handleLogScenario = async (sc: NutritionScenario) => {
    setLoading(true);
    const entry: DemoMealEntry = {
      id: `custom-${Date.now()}`,
      dayKey: selectedDay,
      meal_name: portionMultiplier === 1 ? sc.title : `${sc.title} (${portionMultiplier}x)`,
      meal_type: sc.meal_type,
      timestamp: new Date().toISOString(),
      calories: Math.round(sc.calories * portionMultiplier),
      protein: Math.round(sc.protein_g * portionMultiplier * 10) / 10,
      carbs: Math.round(sc.carbs_g * portionMultiplier * 10) / 10,
      fat: Math.round(sc.fat_g * portionMultiplier * 10) / 10,
      fiber: Math.round(sc.fiber_g * portionMultiplier * 10) / 10,
      source: sc.source,
      scenarioId: sc.id,
    };
    const next = [entry, ...customMeals];
    setCustomMeals(next);
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      const token = typeof window !== "undefined" ? localStorage.getItem("access_token") : null;
      if (token) {
        await mealsService.logMeal({
          name: entry.meal_name,
          meal_type: entry.meal_type,
          items: [
            {
              food_name: entry.meal_name,
              calories: entry.calories,
              protein_g: entry.protein,
              carbs_g: entry.carbs,
              fat_g: entry.fat,
              quantity: portionMultiplier,
              unit: "serving",
            },
          ],
        } as any);
        setBackendLive(true);
      }
    } catch {
      // session-scoped demo mode remains active
    } finally {
      setLoading(false);
    }
  };

  const handleResetDemo = () => {
    setCustomMeals([]);
    setPortionMultiplier(1);
    setSelectedDay(availableDays[0]);
    try {
      sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  const scA = NUTRITION_SCENARIOS.find((s) => s.id === compareScenarioA) || NUTRITION_SCENARIOS[0];
  const scB = NUTRITION_SCENARIOS.find((s) => s.id === compareScenarioB) || NUTRITION_SCENARIOS[7];

  const mealColumns: Column<DemoMealEntry>[] = [
    { header: "Meal", accessorKey: "meal_name", className: "font-semibold text-white", sortable: true },
    {
      header: "Slot",
      cell: (item) => (
        <Badge variant="info" className="capitalize">
          {item.meal_type}
        </Badge>
      ),
    },
    { header: "Calories", accessorKey: "calories", className: "text-amber-400 font-bold", sortable: true },
    { header: "Protein (g)", accessorKey: "protein", sortable: true },
    { header: "Carbs (g)", accessorKey: "carbs" },
    { header: "Fat (g)", accessorKey: "fat" },
    {
      header: "Ingestion",
      cell: (item) => (
        <Badge variant={item.source === "whatsapp_sim" ? "success" : "warning"}>
          {item.source === "whatsapp_sim" ? "WhatsApp Sim" : "Manual"}
        </Badge>
      ),
    },
  ];

  const calPct = Math.min(Math.round((dayTotals.calories / profile.calorieTarget) * 100), 150);

  return (
    <div className="space-y-6">
      {/* Header + Controls */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 p-5 rounded-2xl glass-card border border-slate-800">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Zap className="h-5 w-5 text-emerald-400" /> Nutrition &amp; Meal Overview
            </h2>
            <Badge variant={backendLive ? "success" : "info"}>
              {backendLive ? "Live Backend Synced" : "Interactive Demo Workspace (30-Day Dataset)"}
            </Badge>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Estimated calories &amp; macros across 25 scenarios, 105 food references, and 30 days of synthetic logs. Not medical advice; WhatsApp Cloud delivery disabled.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="Nutrition Profile"
            value={selectedProfileId}
            onChange={(e) => setSelectedProfileId(e.target.value)}
            className="rounded-lg bg-slate-900 border border-slate-700 px-3 py-1.5 text-xs text-slate-200"
          >
            {NUTRITION_PROFILES.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} — {p.goalLabel}
              </option>
            ))}
          </select>
          <select
            aria-label="Analysis Date"
            value={selectedDay}
            onChange={(e) => setSelectedDay(e.target.value)}
            className="rounded-lg bg-slate-900 border border-slate-700 px-3 py-1.5 text-xs text-slate-200"
          >
            {availableDays.map((d) => (
              <option key={d} value={d}>
                Date: {d}
              </option>
            ))}
          </select>
          <Button variant="outline" size="sm" onClick={handleResetDemo}>
            <RotateCcw className="h-3.5 w-3.5 mr-1" /> Reset Demo
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="Daily Calories"
          value={`${dayTotals.calories} kcal`}
          subtitle={`${calPct}% of ${profile.calorieTarget} kcal target (${dayMeals.length} meals)`}
          icon={Flame}
        />
        <StatsCard
          title="Protein Intake"
          value={`${dayTotals.protein} g`}
          subtitle={`Goal: ${profile.proteinTarget} g (${Math.round((dayTotals.protein / profile.proteinTarget) * 100)}%)`}
          icon={Scale}
        />
        <StatsCard
          title="Carbs / Fat Split"
          value={`${dayTotals.carbs}g / ${dayTotals.fat}g`}
          subtitle={`Fiber: ${dayTotals.fiber} g logged`}
          icon={Sparkles}
        />
        <StatsCard
          title="30-Day Dataset"
          value={`${allMeals.length} meals`}
          subtitle="25 use cases • 105 food references"
          icon={Droplets}
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 p-5 rounded-2xl glass-card border border-slate-800">
          <CalorieTrendChart data={trendData} title="7-Day Calorie Trend (Synthetic History)" />
        </div>
        <div className="p-5 rounded-2xl glass-card border border-slate-800">
          <MacroBreakdownChart
            protein={dayTotals.protein}
            carbs={dayTotals.carbs}
            fat={dayTotals.fat}
          />
        </div>
      </div>

      {/* 25-Scenario Explorer + Live Portion Recalculation */}
      <div className="p-5 rounded-2xl glass-card border border-slate-800 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-bold text-white">
              Nutrition Scenario Explorer ({NUTRITION_SCENARIOS.length} Use Cases)
            </h3>
            <p className="text-xs text-slate-400">
              Search by dietary goal, adjust portion multiplier, and log directly to recalculate {selectedDay} totals.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="h-3.5 w-3.5 text-slate-400 absolute left-2.5 top-2.5" />
              <input
                type="text"
                value={scSearch}
                onChange={(e) => setScSearch(e.target.value)}
                placeholder="Search 25 scenarios..."
                className="pl-8 pr-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-slate-200"
              />
            </div>
            <select
              aria-label="Scenario Category"
              value={scCategory}
              onChange={(e) => setScCategory(e.target.value)}
              className="rounded-lg bg-slate-900 border border-slate-700 px-3 py-1.5 text-xs text-slate-200"
            >
              {["All", "Breakfast", "Lunch", "Dinner", "Snack", "Workout", "Hydration", "Analysis"].map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <div className="flex items-center gap-1 bg-slate-900 border border-slate-700 rounded-lg p-1">
              {[0.5, 1, 1.5, 2].map((mult) => (
                <button
                  key={mult}
                  type="button"
                  onClick={() => setPortionMultiplier(mult)}
                  className={`px-2 py-0.5 text-xs rounded ${
                    portionMultiplier === mult ? "bg-emerald-500 text-slate-950 font-bold" : "text-slate-300"
                  }`}
                >
                  {mult}x
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 max-h-72 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-2.5 pr-1">
            {filteredScenarios.map((sc) => {
              const active = selectedScenario.id === sc.id;
              return (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => setSelectedScenario(sc)}
                  className={`text-left p-3 rounded-xl border transition ${
                    active
                      ? "border-emerald-500 bg-emerald-500/10"
                      : "border-slate-800 bg-slate-900/60 hover:border-slate-700"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-mono text-emerald-400">{sc.id}</span>
                    <Badge variant="info">{sc.category}</Badge>
                  </div>
                  <div className="text-xs font-semibold text-white mt-1 line-clamp-1">{sc.title}</div>
                  <div className="text-[11px] text-slate-400 mt-1">
                    {Math.round(sc.calories * portionMultiplier)} kcal • {Math.round(sc.protein_g * portionMultiplier)}g P
                  </div>
                </button>
              );
            })}
          </div>

          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 flex flex-col justify-between gap-3">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-emerald-400">{selectedScenario.id}</span>
                <Badge variant="success">{portionMultiplier}x Portion</Badge>
              </div>
              <h4 className="text-sm font-bold text-white mt-1">{selectedScenario.title}</h4>
              <p className="text-xs text-slate-400 mt-1">{selectedScenario.description}</p>
              <div className="grid grid-cols-4 gap-2 mt-3 text-center">
                <div className="p-2 rounded bg-slate-950/70">
                  <div className="text-[10px] text-slate-400">KCAL</div>
                  <div className="text-xs font-bold text-amber-400">
                    {Math.round(selectedScenario.calories * portionMultiplier)}
                  </div>
                </div>
                <div className="p-2 rounded bg-slate-950/70">
                  <div className="text-[10px] text-slate-400">PROT</div>
                  <div className="text-xs font-bold text-emerald-400">
                    {Math.round(selectedScenario.protein_g * portionMultiplier)}g
                  </div>
                </div>
                <div className="p-2 rounded bg-slate-950/70">
                  <div className="text-[10px] text-slate-400">CARBS</div>
                  <div className="text-xs font-bold text-cyan-400">
                    {Math.round(selectedScenario.carbs_g * portionMultiplier)}g
                  </div>
                </div>
                <div className="p-2 rounded bg-slate-950/70">
                  <div className="text-[10px] text-slate-400">FAT</div>
                  <div className="text-xs font-bold text-purple-400">
                    {Math.round(selectedScenario.fat_g * portionMultiplier)}g
                  </div>
                </div>
              </div>
              <p className="text-[11px] text-emerald-300/90 mt-3">{selectedScenario.insight}</p>
            </div>
            <Button onClick={() => handleLogScenario(selectedScenario)} isLoading={loading} className="w-full gap-1.5">
              <PlusCircle className="h-4 w-4" /> Log to {selectedDay} Diary
            </Button>
          </div>
        </div>
      </div>

      {/* Meal & Day Comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-5 rounded-2xl glass-card border border-slate-800 space-y-3">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <GitCompare className="h-4 w-4 text-cyan-400" /> Compare Any Two Meals
          </h3>
          <div className="grid grid-cols-2 gap-2">
            <select
              aria-label="Meal A"
              value={compareScenarioA}
              onChange={(e) => setCompareScenarioA(e.target.value)}
              className="rounded-lg bg-slate-900 border border-slate-700 px-2.5 py-1.5 text-xs text-slate-200"
            >
              {NUTRITION_SCENARIOS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.id}: {s.title}
                </option>
              ))}
            </select>
            <select
              aria-label="Meal B"
              value={compareScenarioB}
              onChange={(e) => setCompareScenarioB(e.target.value)}
              className="rounded-lg bg-slate-900 border border-slate-700 px-2.5 py-1.5 text-xs text-slate-200"
            >
              {NUTRITION_SCENARIOS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.id}: {s.title}
                </option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-3 gap-2 text-xs pt-1">
            <div className="font-semibold text-slate-400">Metric</div>
            <div className="font-semibold text-emerald-400">{scA.id}</div>
            <div className="font-semibold text-cyan-400">{scB.id}</div>
            <div className="text-slate-300">Calories</div>
            <div className="text-white">{scA.calories} kcal</div>
            <div className="text-white">{scB.calories} kcal</div>
            <div className="text-slate-300">Protein</div>
            <div className="text-white">{scA.protein_g} g</div>
            <div className="text-white">{scB.protein_g} g</div>
            <div className="text-slate-300">Carbs / Fat</div>
            <div className="text-white">{scA.carbs_g}g / {scA.fat_g}g</div>
            <div className="text-white">{scB.carbs_g}g / {scB.fat_g}g</div>
          </div>
        </div>

        <div className="p-5 rounded-2xl glass-card border border-slate-800 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-base font-bold text-white">Compare Days ({selectedDay} vs {compareDay})</h3>
            <select
              aria-label="Compare Date"
              value={compareDay}
              onChange={(e) => setCompareDay(e.target.value)}
              className="rounded-lg bg-slate-900 border border-slate-700 px-2.5 py-1 text-xs text-slate-200"
            >
              {availableDays.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-3 gap-2 text-xs">
            <div className="font-semibold text-slate-400">Daily Metric</div>
            <div className="font-semibold text-emerald-400">{selectedDay}</div>
            <div className="font-semibold text-cyan-400">{compareDay}</div>
            <div className="text-slate-300">Total Calories</div>
            <div className="text-white">{dayTotals.calories} kcal</div>
            <div className="text-white">{compareDayTotals.calories} kcal</div>
            <div className="text-slate-300">Total Protein</div>
            <div className="text-white">{dayTotals.protein} g</div>
            <div className="text-white">{compareDayTotals.protein} g</div>
            <div className="text-slate-300">Delta vs Target</div>
            <div className="text-white">{dayTotals.calories - profile.calorieTarget} kcal</div>
            <div className="text-white">{compareDayTotals.calories - profile.calorieTarget} kcal</div>
          </div>
        </div>
      </div>

      {/* Selected Day Food Diary Table */}
      <div className="p-5 rounded-2xl glass-card border border-slate-800 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-white">Food Diary for {selectedDay}</h3>
          <Button variant="outline" size="sm" onClick={() => setSelectedDay(availableDays[0])} isLoading={loading}>
            <RefreshCw className="h-3.5 w-3.5 mr-1" /> Today
          </Button>
        </div>
        <DataTable columns={mealColumns} data={dayMeals} keyExtractor={(item) => item.id} />
      </div>

      {/* 105 Food Reference Search */}
      <div className="p-5 rounded-2xl glass-card border border-slate-800 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-base font-bold text-white">Food Reference Library ({FOOD_REFERENCE_ITEMS.length} Items)</h3>
            <p className="text-xs text-slate-400">Estimated per-serving macronutrient references.</p>
          </div>
          <input
            type="text"
            value={foodQuery}
            onChange={(e) => setFoodQuery(e.target.value)}
            placeholder="Search oats, paneer, salmon, dal..."
            className="rounded-lg bg-slate-900 border border-slate-700 px-3 py-1.5 text-xs text-slate-200 w-full sm:w-64"
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {filteredFoods.map((f) => (
            <div key={f.id} className="p-3 rounded-xl bg-slate-900/70 border border-slate-800 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] text-emerald-400">{f.id}</span>
                <span className="text-[10px] text-slate-400">{f.category}</span>
              </div>
              <div className="font-semibold text-white mt-1">{f.name}</div>
              <div className="text-[11px] text-slate-400">{f.serving}</div>
              <div className="mt-1.5 text-[11px] text-amber-300">
                {f.calories} kcal • {f.protein_g}P / {f.carbs_g}C / {f.fat_g}F
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
