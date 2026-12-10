"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Download, Table as TableIcon, BarChart3, Scale } from "lucide-react";
import { useNutritionState } from "@/contexts/NutritionStateContext";
import { computeMacroEnergyShare, round1 } from "@/lib/nutrition-engine";
import { Button } from "@/components/ui/button";
import { DemoDisclosure } from "@/components/ui/DemoDisclosure";
import { EmptyState } from "@/components/ui/empty-state";
import { clsx } from "clsx";

type WindowDays = 7 | 14 | 30;

const ATELIER_TOOLTIP_STYLE: React.CSSProperties = {
  backgroundColor: "#0F211B",
  borderColor: "#254438",
  borderRadius: "12px",
  color: "#FAF9F5",
  fontSize: "12px",
  boxShadow: "0 12px 30px rgba(0,0,0,0.22)",
};

export const AnalyticsStudio: React.FC = () => {
  const {
    isDemoMode,
    availableDays,
    allMeals,
    activeProfile,
    profiles,
    selectedProfileId,
    setSelectedProfileId,
    weightHistory,
    setSelectedDate,
  } = useNutritionState();

  const [windowDays, setWindowDays] = useState<WindowDays>(14);
  const [showTables, setShowTables] = useState(false);

  const selectedDays = useMemo(
    () => availableDays.slice(0, windowDays).reverse(),
    [availableDays, windowDays]
  );

  const dailySeries = useMemo(() => {
    return selectedDays.map((dayKey) => {
      const meals = allMeals.filter((m) => m.dayKey === dayKey);
      const calories = Math.round(meals.reduce((s, m) => s + m.calories, 0));
      const protein = round1(meals.reduce((s, m) => s + m.protein, 0));
      const carbs = round1(meals.reduce((s, m) => s + m.carbs, 0));
      const fat = round1(meals.reduce((s, m) => s + m.fat, 0));
      const fiber = round1(meals.reduce((s, m) => s + (m.fiber ?? 0), 0));
      return {
        dayKey,
        label: dayKey.slice(5),
        calories,
        protein,
        carbs,
        fat,
        fiber,
        variance: calories - activeProfile.calorieTarget,
        mealCount: meals.length,
        targetCalories: activeProfile.calorieTarget,
      };
    });
  }, [selectedDays, allMeals, activeProfile.calorieTarget]);

  const windowMeals = useMemo(() => {
    const daySet = new Set(selectedDays);
    return allMeals.filter((m) => daySet.has(m.dayKey));
  }, [allMeals, selectedDays]);

  const macroSummary = useMemo(() => {
    const p = windowMeals.reduce((s, m) => s + m.protein, 0);
    const c = windowMeals.reduce((s, m) => s + m.carbs, 0);
    const f = windowMeals.reduce((s, m) => s + m.fat, 0);
    const share = computeMacroEnergyShare(p, c, f);
    return [
      { name: "Protein (kcal%)", value: share.proteinPct, grams: Math.round(p), fill: "#1B6B50" },
      { name: "Carbs (kcal%)", value: share.carbsPct, grams: Math.round(c), fill: "#B87D14" },
      { name: "Fat (kcal%)", value: share.fatPct, grams: Math.round(f), fill: "#6E5BB5" },
    ];
  }, [windowMeals]);

  const weeklyComparison = useMemo(() => {
    const last30 = availableDays.slice(0, 28).reverse();
    const weeks: Array<{ week: string; avgCalories: number; avgProtein: number }> = [];
    for (let w = 0; w < 4; w++) {
      const slice = last30.slice(w * 7, w * 7 + 7);
      if (slice.length === 0) continue;
      const dayTotals = slice.map((dk) => {
        const list = allMeals.filter((m) => m.dayKey === dk);
        return {
          cal: list.reduce((s, m) => s + m.calories, 0),
          pro: list.reduce((s, m) => s + m.protein, 0),
        };
      });
      weeks.push({
        week: `Week ${w + 1}`,
        avgCalories: Math.round(dayTotals.reduce((s, d) => s + d.cal, 0) / slice.length),
        avgProtein: Math.round(dayTotals.reduce((s, d) => s + d.pro, 0) / slice.length),
      });
    }
    return weeks;
  }, [availableDays, allMeals]);

  const slotContribution = useMemo(() => {
    const slots = ["breakfast", "lunch", "snack", "dinner"] as const;
    return slots.map((slot) => {
      const list = windowMeals.filter((m) => m.meal_type === slot);
      const calories = Math.round(list.reduce((s, m) => s + m.calories, 0));
      const protein = Math.round(list.reduce((s, m) => s + m.protein, 0));
      return {
        slot: slot.charAt(0).toUpperCase() + slot.slice(1),
        calories,
        protein,
        count: list.length,
      };
    });
  }, [windowMeals]);

  const topFoods = useMemo(() => {
    const map = new Map<string, { name: string; totalCalories: number; count: number }>();
    for (const m of windowMeals) {
      const prev = map.get(m.meal_name) || { name: m.meal_name, totalCalories: 0, count: 0 };
      prev.totalCalories += m.calories;
      prev.count += 1;
      map.set(m.meal_name, prev);
    }
    return Array.from(map.values())
      .sort((a, b) => b.totalCalories - a.totalCalories)
      .slice(0, 6)
      .map((x) => ({
        name: x.name.length > 26 ? x.name.slice(0, 24) + "…" : x.name,
        calories: Math.round(x.totalCalories),
        count: x.count,
      }));
  }, [windowMeals]);

  const heatmap30 = useMemo(() => {
    return availableDays
      .slice(0, 30)
      .reverse()
      .map((dayKey) => {
        const list = allMeals.filter((m) => m.dayKey === dayKey);
        const kcal = Math.round(list.reduce((s, m) => s + m.calories, 0));
        return { dayKey, count: list.length, kcal };
      });
  }, [availableDays, allMeals]);

  const avgCalories = useMemo(() => {
    if (dailySeries.length === 0) return 0;
    return Math.round(dailySeries.reduce((s, d) => s + d.calories, 0) / dailySeries.length);
  }, [dailySeries]);

  const avgProtein = useMemo(() => {
    if (dailySeries.length === 0) return 0;
    return round1(dailySeries.reduce((s, d) => s + d.protein, 0) / dailySeries.length);
  }, [dailySeries]);

  const handleExportCsv = () => {
    const header = "date,calories_kcal,protein_g,carbs_g,fat_g,fiber_g,meals_logged,target_kcal\n";
    const rows = dailySeries
      .map(
        (d) =>
          `${d.dayKey},${d.calories},${d.protein},${d.carbs},${d.fat},${d.fiber},${d.mealCount},${d.targetCalories}`
      )
      .join("\n");
    const blob = new Blob([header + rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `nutrichat-analytics-${windowDays}d.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Header & Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <DemoDisclosure variant={isDemoMode ? "demo" : "insights"} />
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-foreground">
            Nutrition Analytics Studio
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl">
            12 interactive visualizations calculated live from your shared diary state. Adding,
            editing, or removing a meal updates every chart immediately.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-xl border border-border bg-card p-1 gap-1">
            {([7, 14, 30] as WindowDays[]).map((w) => (
              <button
                key={w}
                type="button"
                onClick={() => setWindowDays(w)}
                className={clsx(
                  "rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
                  windowDays === w
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {w}d
              </button>
            ))}
          </div>

          {isDemoMode && (
            <select
              aria-label="Analytics profile"
              value={selectedProfileId}
              onChange={(e) => setSelectedProfileId(e.target.value)}
              className="h-9 rounded-xl border border-input bg-card px-2.5 text-xs font-medium text-foreground"
            >
              {profiles.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          )}

          <Button
            variant={showTables ? "primary" : "outline"}
            size="sm"
            onClick={() => setShowTables((s) => !s)}
            className="gap-1.5"
          >
            <TableIcon className="h-3.5 w-3.5" /> {showTables ? "Chart View" : "Data Table"}
          </Button>

          <Button variant="outline" size="sm" onClick={handleExportCsv} className="gap-1.5">
            <Download className="h-3.5 w-3.5" /> Export CSV
          </Button>
        </div>
      </div>

      {/* Unified Obsidian Atelier Summary Ribbon */}
      <div className="rounded-3xl bg-[#0F211B] text-[#FAF9F5] border border-[#1E3B30] grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/12 overflow-hidden">
        <div className="p-5 sm:p-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#9AD18B]">
            {windowDays}-Day Avg Energy
          </p>
          <p className="font-display text-3xl font-normal text-white tabular-nums mt-1">
            {avgCalories.toLocaleString()} <span className="text-xs font-mono text-white/60">kcal</span>
          </p>
          <p className="font-mono text-[11px] text-white/60 mt-1">
            Target: {activeProfile.calorieTarget.toLocaleString()} kcal
          </p>
        </div>
        <div className="p-5 sm:p-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#9AD18B]">
            {windowDays}-Day Avg Protein
          </p>
          <p className="font-display text-3xl font-normal text-white tabular-nums mt-1">
            {avgProtein} <span className="text-xs font-mono text-white/60">g</span>
          </p>
          <p className="font-mono text-[11px] text-white/60 mt-1">
            Target: {activeProfile.proteinTarget} g
          </p>
        </div>
        <div className="p-5 sm:p-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#F49A55]">
            Meals Logged ({windowDays}d)
          </p>
          <p className="font-display text-3xl font-normal text-white tabular-nums mt-1">
            {windowMeals.length}
          </p>
          <p className="font-mono text-[11px] text-white/60 mt-1">Shared diary records</p>
        </div>
        <div className="p-5 sm:p-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#B9AFE7]">
            Active Days
          </p>
          <p className="font-display text-3xl font-normal text-white tabular-nums mt-1">
            {dailySeries.filter((d) => d.mealCount > 0).length} / {dailySeries.length}
          </p>
          <p className="font-mono text-[11px] text-white/60 mt-1">Days with &ge; 1 entry</p>
        </div>
      </div>

      {showTables ? (
        <div className="editorial-card p-5 overflow-x-auto">
          <h2 className="font-display text-xl font-semibold mb-4">
            Accessible Daily Nutrition Table ({windowDays} days)
          </h2>
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-border text-muted-foreground">
                <th className="py-2.5 pr-4">Date</th>
                <th className="py-2.5 pr-4">Calories (kcal)</th>
                <th className="py-2.5 pr-4">Target Variance</th>
                <th className="py-2.5 pr-4">Protein (g)</th>
                <th className="py-2.5 pr-4">Carbs (g)</th>
                <th className="py-2.5 pr-4">Fat (g)</th>
                <th className="py-2.5 pr-4">Fiber (g)</th>
                <th className="py-2.5">Meals</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60 tabular-nums">
              {dailySeries.map((d) => (
                <tr key={d.dayKey}>
                  <td className="py-2.5 pr-4 font-semibold">{d.dayKey}</td>
                  <td className="py-2.5 pr-4">{d.calories}</td>
                  <td className="py-2.5 pr-4">{d.variance >= 0 ? `+${d.variance}` : d.variance}</td>
                  <td className="py-2.5 pr-4">{d.protein}</td>
                  <td className="py-2.5 pr-4">{d.carbs}</td>
                  <td className="py-2.5 pr-4">{d.fat}</td>
                  <td className="py-2.5 pr-4">{d.fiber}</td>
                  <td className="py-2.5">{d.mealCount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* 1. Daily Calorie Intake Trend */}
          <div className="editorial-card p-5 space-y-3">
            <div>
              <h2 className="font-display text-lg font-semibold">1. Daily Energy Intake Trend</h2>
              <p className="text-xs text-muted-foreground">
                Logged kcal vs {activeProfile.calorieTarget.toLocaleString()} kcal reference line
              </p>
            </div>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={dailySeries}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(120,130,115,0.2)" />
                  <XAxis dataKey="label" tick={{ fontSize: 11 }} />
                  <YAxis domain={[0, "auto"]} tick={{ fontSize: 11 }} />
                  <Tooltip contentStyle={ATELIER_TOOLTIP_STYLE} itemStyle={{ color: "#FAF9F5" }} labelStyle={{ color: "#9AD18B", fontWeight: 600 }} />
                  <ReferenceLine
                    y={activeProfile.calorieTarget}
                    stroke="#183E32"
                    strokeDasharray="4 4"
                    label={{ value: "Target", position: "right", fontSize: 10 }}
                  />
                  <Area
                    type="linear"
                    dataKey="calories"
                    name="Calories (kcal)"
                    stroke="#D96B27"
                    fill="#F49A55"
                    fillOpacity={0.25}
                    strokeWidth={2}
                    isAnimationActive={false}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* 2. Protein Intake Trend */}
          <div className="editorial-card p-5 space-y-3">
            <div>
              <h2 className="font-display text-lg font-semibold">2. Protein Intake Trend</h2>
              <p className="text-xs text-muted-foreground">
                Daily grams of protein vs {activeProfile.proteinTarget}g target
              </p>
            </div>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={dailySeries}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(120,130,115,0.2)" />
                  <XAxis dataKey="label" tick={{ fontSize: 11 }} />
                  <YAxis domain={[0, "auto"]} tick={{ fontSize: 11 }} />
                  <Tooltip contentStyle={ATELIER_TOOLTIP_STYLE} itemStyle={{ color: "#FAF9F5" }} labelStyle={{ color: "#9AD18B", fontWeight: 600 }} />
                  <ReferenceLine y={activeProfile.proteinTarget} stroke="#D96B27" strokeDasharray="4 4" />
                  <Bar dataKey="protein" name="Protein (g)" fill="#1B6B50" radius={[6, 6, 0, 0]} isAnimationActive={false} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* 3. Carbohydrate Intake Trend */}
          <div className="editorial-card p-5 space-y-3">
            <div>
              <h2 className="font-display text-lg font-semibold">3. Carbohydrate Intake Trend</h2>
              <p className="text-xs text-muted-foreground">Daily carbohydrates (g)</p>
            </div>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={dailySeries}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(120,130,115,0.2)" />
                  <XAxis dataKey="label" tick={{ fontSize: 11 }} />
                  <YAxis domain={[0, "auto"]} tick={{ fontSize: 11 }} />
                  <Tooltip contentStyle={ATELIER_TOOLTIP_STYLE} itemStyle={{ color: "#FAF9F5" }} labelStyle={{ color: "#9AD18B", fontWeight: 600 }} />
                  <Line type="linear" dataKey="carbs" name="Carbs (g)" stroke="#B87D14" strokeWidth={2} dot={{ r: 3 }} isAnimationActive={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* 4. Fat Intake Trend */}
          <div className="editorial-card p-5 space-y-3">
            <div>
              <h2 className="font-display text-lg font-semibold">4. Dietary Fat Intake Trend</h2>
              <p className="text-xs text-muted-foreground">Daily dietary fat (g)</p>
            </div>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={dailySeries}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(120,130,115,0.2)" />
                  <XAxis dataKey="label" tick={{ fontSize: 11 }} />
                  <YAxis domain={[0, "auto"]} tick={{ fontSize: 11 }} />
                  <Tooltip contentStyle={ATELIER_TOOLTIP_STYLE} itemStyle={{ color: "#FAF9F5" }} labelStyle={{ color: "#9AD18B", fontWeight: 600 }} />
                  <Line type="linear" dataKey="fat" name="Fat (g)" stroke="#6E5BB5" strokeWidth={2} dot={{ r: 3 }} isAnimationActive={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* 5. Macro Energy Share Donut */}
          <div className="editorial-card p-5 space-y-3">
            <div>
              <h2 className="font-display text-lg font-semibold">5. Calorie-Weighted Macro Distribution</h2>
              <p className="text-xs text-muted-foreground">Share of logged kcal across protein, carbs &amp; fat</p>
            </div>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={macroSummary}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={56}
                    outerRadius={86}
                    paddingAngle={3}
                    isAnimationActive={false}
                  >
                    {macroSummary.map((entry) => (
                      <Cell key={entry.name} fill={entry.fill} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={ATELIER_TOOLTIP_STYLE} itemStyle={{ color: "#FAF9F5" }} labelStyle={{ color: "#9AD18B", fontWeight: 600 }} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* 6. Weekly Calorie Comparison */}
          <div className="editorial-card p-5 space-y-3">
            <div>
              <h2 className="font-display text-lg font-semibold">6. Weekly Average Comparison</h2>
              <p className="text-xs text-muted-foreground">Rolling 7-day average kcal across 4 weeks</p>
            </div>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weeklyComparison}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(120,130,115,0.2)" />
                  <XAxis dataKey="week" tick={{ fontSize: 11 }} />
                  <YAxis domain={[0, "auto"]} tick={{ fontSize: 11 }} />
                  <Tooltip contentStyle={ATELIER_TOOLTIP_STYLE} itemStyle={{ color: "#FAF9F5" }} labelStyle={{ color: "#9AD18B", fontWeight: 600 }} />
                  <Bar dataKey="avgCalories" name="Avg kcal/day" fill="#183E32" radius={[6, 6, 0, 0]} isAnimationActive={false} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* 7. Daily Target Variance */}
          <div className="editorial-card p-5 space-y-3">
            <div>
              <h2 className="font-display text-lg font-semibold">7. Daily Target vs Logged Variance</h2>
              <p className="text-xs text-muted-foreground">Neutral kcal difference relative to selected target</p>
            </div>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={dailySeries}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(120,130,115,0.2)" />
                  <XAxis dataKey="label" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip contentStyle={ATELIER_TOOLTIP_STYLE} itemStyle={{ color: "#FAF9F5" }} labelStyle={{ color: "#9AD18B", fontWeight: 600 }} />
                  <ReferenceLine y={0} stroke="#627057" />
                  <Bar dataKey="variance" name="Variance (kcal)" isAnimationActive={false}>
                    {dailySeries.map((entry) => (
                      <Cell
                        key={entry.dayKey}
                        fill={entry.variance >= 0 ? "#D96B27" : "#4F772D"}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* 8. Meal Category Contribution */}
          <div className="editorial-card p-5 space-y-3">
            <div>
              <h2 className="font-display text-lg font-semibold">8. Energy by Meal Slot</h2>
              <p className="text-xs text-muted-foreground">Total kcal logged per breakfast, lunch, snack &amp; dinner</p>
            </div>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={slotContribution}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(120,130,115,0.2)" />
                  <XAxis dataKey="slot" tick={{ fontSize: 11 }} />
                  <YAxis domain={[0, "auto"]} tick={{ fontSize: 11 }} />
                  <Tooltip contentStyle={ATELIER_TOOLTIP_STYLE} itemStyle={{ color: "#FAF9F5" }} labelStyle={{ color: "#9AD18B", fontWeight: 600 }} />
                  <Bar dataKey="calories" name="Calories (kcal)" fill="#F49A55" radius={[6, 6, 0, 0]} isAnimationActive={false} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* 9. 30-Day Logging Consistency Calendar Heatmap */}
          <div className="editorial-card p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-display text-lg font-semibold">9. 30-Day Consistency Heatmap</h2>
                <p className="text-xs text-muted-foreground">Tap any day cell to inspect it on Today</p>
              </div>
              <BarChart3 className="h-4 w-4 text-primary" />
            </div>
            <div className="grid grid-cols-6 sm:grid-cols-10 gap-2">
              {heatmap30.map((cell) => {
                const intensity =
                  cell.count === 0
                    ? "bg-secondary text-muted-foreground"
                    : cell.count <= 2
                      ? "bg-sage/60 text-charcoal"
                      : cell.count <= 4
                        ? "bg-primary/80 text-primary-foreground"
                        : "bg-primary text-primary-foreground";
                return (
                  <Link
                    key={cell.dayKey}
                    href="/dashboard"
                    onClick={() => setSelectedDate(cell.dayKey)}
                    title={`${cell.dayKey}: ${cell.count} meals · ${cell.kcal} kcal`}
                    className={clsx(
                      "rounded-xl p-2 text-center text-[10px] font-semibold tabular-nums transition-transform hover:scale-105",
                      intensity
                    )}
                  >
                    <div>{cell.dayKey.slice(8)}</div>
                    <div className="opacity-80">{cell.count}m</div>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* 10. Fiber Intake Trend */}
          <div className="editorial-card p-5 space-y-3">
            <div>
              <h2 className="font-display text-lg font-semibold">10. Dietary Fiber Trend</h2>
              <p className="text-xs text-muted-foreground">Estimated fiber (g) across logged entries</p>
            </div>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={dailySeries}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(120,130,115,0.2)" />
                  <XAxis dataKey="label" tick={{ fontSize: 11 }} />
                  <YAxis domain={[0, "auto"]} tick={{ fontSize: 11 }} />
                  <Tooltip contentStyle={ATELIER_TOOLTIP_STYLE} itemStyle={{ color: "#FAF9F5" }} labelStyle={{ color: "#9AD18B", fontWeight: 600 }} />
                  <Area type="linear" dataKey="fiber" name="Fiber (g)" stroke="#4F772D" fill="#B6D7A8" fillOpacity={0.4} strokeWidth={2} isAnimationActive={false} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* 11. Weight Trend */}
          <div className="editorial-card p-5 space-y-3">
            <div>
              <h2 className="font-display text-lg font-semibold">11. Weight History</h2>
              <p className="text-xs text-muted-foreground">
                {isDemoMode
                  ? "Synthetic demonstration weight readings (kg)"
                  : "User-entered weight check-ins (kg)"}
              </p>
            </div>
            {weightHistory.length === 0 ? (
              <EmptyState
                title="No weight entries recorded"
                description="Log an optional weight check-in on the Progress page to see a chart here."
                icon={Scale}
              />
            ) : (
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={weightHistory}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(120,130,115,0.2)" />
                    <XAxis dataKey="dayKey" tickFormatter={(v) => String(v).slice(5)} tick={{ fontSize: 11 }} />
                    <YAxis domain={["dataMin - 2", "dataMax + 2"]} tick={{ fontSize: 11 }} />
                    <Tooltip contentStyle={ATELIER_TOOLTIP_STYLE} itemStyle={{ color: "#FAF9F5" }} labelStyle={{ color: "#9AD18B", fontWeight: 600 }} />
                    <Line type="linear" dataKey="weightKg" name="Weight (kg)" stroke="#1F7A8C" strokeWidth={2} dot={{ r: 3 }} isAnimationActive={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>

          {/* 12. Top Foods & Daily Meal Count */}
          <div className="editorial-card p-5 space-y-3">
            <div>
              <h2 className="font-display text-lg font-semibold">12. Top Energy Contributors</h2>
              <p className="text-xs text-muted-foreground">Highest cumulative kcal meals over {windowDays}d</p>
            </div>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={topFoods} layout="vertical" margin={{ left: 10, right: 16 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(120,130,115,0.2)" />
                  <XAxis type="number" tick={{ fontSize: 11 }} />
                  <YAxis type="category" dataKey="name" width={135} tick={{ fontSize: 10 }} />
                  <Tooltip contentStyle={ATELIER_TOOLTIP_STYLE} itemStyle={{ color: "#FAF9F5" }} labelStyle={{ color: "#9AD18B", fontWeight: 600 }} />
                  <Bar dataKey="calories" name="Total kcal" fill="#183E32" radius={[0, 6, 6, 0]} isAnimationActive={false} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
