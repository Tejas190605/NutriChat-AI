"use client";

import React, { useEffect, useState } from "react";
import { StatsCard } from "@/components/ui/stats-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CalorieTrendChart } from "@/components/charts/CalorieTrendChart";
import { MacroBreakdownChart } from "@/components/charts/MacroBreakdownChart";
import { DataTable, Column } from "@/components/data/DataTable";
import { mealsService } from "@/services/meals.service";
import { Meal } from "@/types/meal";
import { Activity, Flame, Scale, HeartPulse, BrainCircuit, MessageSquare, Zap, RefreshCw } from "lucide-react";

export default function DashboardOverviewPage() {
  const [meals, setMeals] = useState<Meal[]>([]);
  const [loading, setLoading] = useState(false);
  const [apiNotice, setApiNotice] = useState<string | null>(null);

  const fetchMeals = async () => {
    setLoading(true);
    setApiNotice(null);
    try {
      const data = await mealsService.getMeals();
      setMeals(data);
    } catch {
      setMeals([]);
      setApiNotice("Sign in with an active backend session to view live meal logs and nutrition totals.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMeals();
  }, []);

  const totalCalories = meals.reduce((sum, m) => sum + Number(m.calories || 0), 0);
  const totalProtein = Math.round(meals.reduce((sum, m) => sum + Number(m.protein || 0), 0));
  const totalCarbs = Math.round(meals.reduce((sum, m) => sum + Number(m.carbs || 0), 0));
  const totalFat = Math.round(meals.reduce((sum, m) => sum + Number(m.fat || 0), 0));

  const trendData =
    meals.length > 0
      ? meals.slice(0, 7).map((m) => ({
          day: new Date(m.timestamp).toLocaleDateString(undefined, { weekday: "short" }),
          calories: Number(m.calories || 0),
        }))
      : [{ day: "Today", calories: 0 }];

  const mealColumns: Column<Meal>[] = [
    { header: "Meal Name", accessorKey: "meal_name", className: "font-semibold text-white", sortable: true },
    {
      header: "Category",
      cell: (item) => (
        <Badge variant="info" className="capitalize">
          {item.meal_type || "Meal"}
        </Badge>
      ),
    },
    { header: "Calories", accessorKey: "calories", className: "text-amber-400 font-bold", sortable: true },
    { header: "Protein (g)", accessorKey: "protein", sortable: true },
    { header: "Carbs (g)", accessorKey: "carbs" },
    { header: "Fat (g)", accessorKey: "fat" },
    {
      header: "Source",
      cell: (item) => (
        <Badge variant={item.source === "whatsapp" ? "success" : "warning"}>
          {item.source || "Manual"}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-6 rounded-2xl glass-card border border-slate-800">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Zap className="h-6 w-6 text-emerald-400" /> Nutrition &amp; Meal Overview
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Estimated meal calories, macronutrient totals, and prototype WhatsApp ingestion status. Nutritional outputs are estimates, not medical advice.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" onClick={fetchMeals} isLoading={loading}>
            <RefreshCw className="h-4 w-4 mr-1.5" /> Refresh
          </Button>
        </div>
      </div>

      {apiNotice && (
        <div className="p-3 rounded-xl border border-amber-500/40 bg-amber-500/10 text-xs text-amber-200">
          {apiNotice}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="Logged Calories"
          value={`${totalCalories} kcal`}
          subtitle={`${meals.length} logged meals`}
          icon={Flame}
          iconColor="text-amber-400"
        />
        <StatsCard
          title="Protein Intake"
          value={`${totalProtein} g`}
          subtitle="From fetched meal logs"
          icon={Scale}
          iconColor="text-emerald-400"
        />
        <StatsCard
          title="Carbs Intake"
          value={`${totalCarbs} g`}
          subtitle="From fetched meal logs"
          icon={HeartPulse}
          iconColor="text-cyan-400"
        />
        <StatsCard
          title="Fat Intake"
          value={`${totalFat} g`}
          subtitle="From fetched meal logs"
          icon={Activity}
          iconColor="text-purple-400"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <CalorieTrendChart data={trendData} className="lg:col-span-2" />
        <MacroBreakdownChart protein={totalProtein} carbs={totalCarbs} fat={totalFat} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-5 rounded-2xl glass-card border border-slate-800 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <BrainCircuit className="h-5 w-5 text-emerald-400" /> AI Nutrition Pipeline
            </h3>
            <Badge variant="info">Prototype Mode</Badge>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            Uses Google Gemini when configured with a server-side key, with deterministic mock/fallback behavior in local offline mode.
          </p>
          <div className="pt-2 text-[11px] text-slate-500">Status depends on backend GEMINI_API_KEY configuration</div>
        </div>

        <div className="p-5 rounded-2xl glass-card border border-slate-800 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <MessageSquare className="h-5 w-5 text-cyan-400" /> WhatsApp Cloud API Pipeline
            </h3>
            <Badge variant="warning">Sandbox / Webhook</Badge>
          </div>
          <div className="space-y-2 text-xs text-slate-300">
            <div className="flex justify-between py-1 border-b border-slate-800">
              <span>Webhook Verification:</span>
              <span className="text-emerald-400 font-semibold">HMAC SHA-256 Enforced</span>
            </div>
            <div className="flex justify-between py-1">
              <span>Live Delivery Status:</span>
              <span className="text-amber-300">Requires Meta Business Phone Setup</span>
            </div>
          </div>
        </div>
      </div>

      <DataTable
        title="Recent Meal Logs"
        columns={mealColumns}
        data={meals}
        keyExtractor={(m) => m.id}
        searchPlaceholder="Search recent meals..."
      />
    </div>
  );
}
