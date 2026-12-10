"use client";

import React, { useMemo, useState } from "react";
import { Plus, Scale, Trash2 } from "lucide-react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useNutritionState } from "@/contexts/NutritionStateContext";
import { useNotification } from "@/contexts/NotificationContext";
import { round1 } from "@/lib/nutrition-engine";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { DemoDisclosure } from "@/components/ui/DemoDisclosure";
import { EmptyState } from "@/components/ui/empty-state";

export const ProgressClient: React.FC = () => {
  const {
    isDemoMode,
    weightHistory,
    addWeightEntry,
    deleteWeightEntry,
    selectedDate,
    availableDays,
    getMealsForDay,
    activeProfile,
  } = useNutritionState();
  const { addToast } = useNotification();

  const [newWeight, setNewWeight] = useState("74.0");
  const [newDate, setNewDate] = useState(selectedDate);
  const [note, setNote] = useState("");

  const weeklyNutrition = useMemo(() => {
    const last7 = availableDays.slice(0, 7);
    const totalCal = last7.reduce(
      (s, dk) => s + getMealsForDay(dk).reduce((a, m) => a + m.calories, 0),
      0
    );
    const totalPro = last7.reduce(
      (s, dk) => s + getMealsForDay(dk).reduce((a, m) => a + m.protein, 0),
      0
    );
    const activeCount = last7.filter((dk) => getMealsForDay(dk).length > 0).length;
    return {
      avgCalories: Math.round(totalCal / Math.max(1, last7.length)),
      avgProtein: round1(totalPro / Math.max(1, last7.length)),
      activeDays: activeCount,
    };
  }, [availableDays, getMealsForDay]);

  const latestWeight = weightHistory[weightHistory.length - 1];
  const earliestWeight = weightHistory[0];
  const weightChange =
    latestWeight && earliestWeight
      ? round1(latestWeight.weightKg - earliestWeight.weightKg)
      : null;

  const handleAddWeight = (e: React.FormEvent) => {
    e.preventDefault();
    const val = Number(newWeight);
    if (!val || val < 25 || val > 350) {
      addToast({
        type: "error",
        title: "Invalid weight value",
        description: "Enter a realistic weight measurement in kg.",
      });
      return;
    }
    addWeightEntry(newDate, val, note.trim() || undefined);
    setNote("");
    addToast({
      type: "success",
      title: "Check-in saved",
      description: `${val} kg logged for ${newDate}.`,
    });
  };

  return (
    <div className="space-y-6">
      <div className="space-y-1.5">
        <DemoDisclosure
          variant={isDemoMode ? "demo" : "insights"}
          text={
            isDemoMode
              ? "Synthetic demonstration weight readings + editable local entries · non-clinical."
              : "Your recorded weight history — empty until you log measurements."
          }
        />
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-foreground">
          Progress &amp; History
        </h1>
        <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl">
          Follow multi-week logging consistency and optional body weight records without
          shame-based alerts or overconfident projections.
        </p>
      </div>

      {/* Summary Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="editorial-card p-5">
          <p className="text-xs text-muted-foreground">Latest Weight Check-In</p>
          <p className="font-display text-2xl font-semibold text-foreground tabular-nums mt-1">
            {latestWeight ? `${latestWeight.weightKg} kg` : "Not recorded"}
          </p>
          <p className="text-[11px] text-muted-foreground">
            {latestWeight
              ? `${latestWeight.dayKey}${latestWeight.isSynthetic ? " (synthetic demo)" : ""}`
              : "Log a check-in below when desired"}
          </p>
        </div>

        <div className="editorial-card p-5">
          <p className="text-xs text-muted-foreground">Period Change</p>
          <p className="font-display text-2xl font-semibold text-foreground tabular-nums mt-1">
            {weightChange !== null
              ? `${weightChange > 0 ? "+" : ""}${weightChange} kg`
              : "—"}
          </p>
          <p className="text-[11px] text-muted-foreground">
            Normal daily fluctuations reflect hydration, salt &amp; meal timing
          </p>
        </div>

        <div className="editorial-card p-5">
          <p className="text-xs text-muted-foreground">7-Day Logging Consistency</p>
          <p className="font-display text-2xl font-semibold text-foreground tabular-nums mt-1">
            {weeklyNutrition.activeDays} / 7 days
          </p>
          <p className="text-[11px] text-muted-foreground tabular-nums">
            Avg {weeklyNutrition.avgCalories.toLocaleString()} kcal · {weeklyNutrition.avgProtein}g
            protein (target {activeProfile.calorieTarget.toLocaleString()} kcal)
          </p>
        </div>
      </div>

      {/* Chart + Check-in Form */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 editorial-card p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-semibold">Weight Trend</h2>
            {isDemoMode && <Badge variant="neutral">Includes Synthetic Demo Points</Badge>}
          </div>

          {weightHistory.length === 0 ? (
            <EmptyState
              title="No weight measurements recorded"
              description="Weight tracking is completely optional. Add an entry on the right if you would like to plot weight history."
              icon={Scale}
            />
          ) : (
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={weightHistory}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(120,130,115,0.2)" />
                  <XAxis dataKey="dayKey" tickFormatter={(v) => String(v).slice(5)} tick={{ fontSize: 11 }} />
                  <YAxis domain={["dataMin - 2", "dataMax + 2"]} tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Line type="linear" dataKey="weightKg" name="Weight (kg)" stroke="#183E32" strokeWidth={2.5} dot={{ r: 3.5 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        <div className="lg:col-span-4 editorial-card p-5 space-y-4">
          <h2 className="font-display text-xl font-semibold">Log Weight Check-In</h2>
          <form onSubmit={handleAddWeight} className="space-y-3">
            <Input
              label="Date"
              type="date"
              value={newDate}
              onChange={(e) => setNewDate(e.target.value)}
              required
            />
            <Input
              label="Weight (kg)"
              type="number"
              step="0.1"
              min={25}
              max={350}
              value={newWeight}
              onChange={(e) => setNewWeight(e.target.value)}
              required
            />
            <Input
              label="Optional Note"
              placeholder="e.g., Morning check-in"
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
            <Button type="submit" className="w-full gap-1.5">
              <Plus className="h-4 w-4" /> Save Check-In
            </Button>
          </form>

          {weightHistory.length > 0 && (
            <div className="pt-3 border-t border-border space-y-2 max-h-52 overflow-y-auto">
              <p className="text-xs font-semibold text-muted-foreground">Recent Entries</p>
              {[...weightHistory].reverse().slice(0, 6).map((w) => (
                <div
                  key={w.id}
                  className="flex items-center justify-between text-xs rounded-xl bg-secondary/60 px-3 py-2"
                >
                  <span className="tabular-nums">
                    <strong>{w.weightKg} kg</strong> · {w.dayKey}
                  </span>
                  <button
                    type="button"
                    aria-label={`Remove weight entry ${w.dayKey}`}
                    onClick={() => deleteWeightEntry(w.id)}
                    className="text-muted-foreground hover:text-destructive cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
