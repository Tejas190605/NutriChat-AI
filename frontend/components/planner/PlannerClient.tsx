"use client";

import React, { useMemo, useState } from "react";
import { Copy, Plus, ShoppingBasket, Trash2 } from "lucide-react";
import { useNutritionState } from "@/contexts/NutritionStateContext";
import { useNotification } from "@/contexts/NotificationContext";
import { BASE_FOOD_RECORDS, NUTRITION_SCENARIOS } from "@/lib/demo-nutrition-data";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog } from "@/components/ui/dialog";
import { DemoDisclosure } from "@/components/ui/DemoDisclosure";
import { clsx } from "clsx";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const SLOTS: Array<"breakfast" | "lunch" | "snack" | "dinner"> = [
  "breakfast",
  "lunch",
  "snack",
  "dinner",
];

export const PlannerClient: React.FC = () => {
  const { plannedMeals, addPlannedMeal, removePlannedMeal } = useNutritionState();
  const { addToast } = useNotification();

  const [selectedDay, setSelectedDay] = useState("Mon");
  const [addSlot, setAddSlot] = useState<"breakfast" | "lunch" | "snack" | "dinner" | null>(null);
  const [sourceTab, setSourceTab] = useState<"scenarios" | "foods">("scenarios");

  const dayPlans = useMemo(
    () => plannedMeals.filter((p) => p.dayOfWeek === selectedDay),
    [plannedMeals, selectedDay]
  );

  const dayTotals = useMemo(
    () =>
      dayPlans.reduce(
        (acc, p) => ({
          calories: acc.calories + p.calories,
          protein: Math.round((acc.protein + p.protein) * 10) / 10,
          carbs: Math.round((acc.carbs + p.carbs) * 10) / 10,
          fat: Math.round((acc.fat + p.fat) * 10) / 10,
        }),
        { calories: 0, protein: 0, carbs: 0, fat: 0 }
      ),
    [dayPlans]
  );

  const groceryList = useMemo(() => {
    const map = new Map<string, { name: string; count: number; servings: string[] }>();
    for (const pm of plannedMeals) {
      if (pm.ingredients && pm.ingredients.length > 0) {
        for (const ing of pm.ingredients) {
          const prev = map.get(ing.name) || { name: ing.name, count: 0, servings: [] };
          prev.count += 1;
          if (!prev.servings.includes(ing.serving)) prev.servings.push(ing.serving);
          map.set(ing.name, prev);
        }
      }
    }
    return Array.from(map.values());
  }, [plannedMeals]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <DemoDisclosure
            variant="demo"
            text="Meal Planner — planned items stay separate from consumed diary logs until you choose to log them."
          />
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-foreground">
            Weekly Meal Planner
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl">
            Organize meals from the 25 scenarios or food reference library and generate a combined
            grocery checklist for known ingredients.
          </p>
        </div>

        <div className="inline-flex flex-wrap gap-1.5">
          {DAYS.map((d) => {
            const count = plannedMeals.filter((p) => p.dayOfWeek === d).length;
            return (
              <button
                key={d}
                type="button"
                onClick={() => setSelectedDay(d)}
                className={clsx(
                  "rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
                  selectedDay === d
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-card text-foreground border-border hover:bg-secondary"
                )}
              >
                {d} <span className="opacity-75">({count})</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Day Summary Strip */}
      <div className="editorial-card p-4 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs text-muted-foreground">Planned for {selectedDay}</p>
          <p className="font-display text-xl font-semibold text-foreground tabular-nums">
            {dayTotals.calories.toLocaleString()} kcal · P {dayTotals.protein}g · C{" "}
            {dayTotals.carbs}g · F {dayTotals.fat}g
          </p>
        </div>
        <Badge variant="info">Planned (Not Auto-Logged)</Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Slots */}
        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {SLOTS.map((slot) => {
            const list = dayPlans.filter((p) => p.mealType === slot);
            return (
              <div key={slot} className="editorial-card p-4 space-y-3">
                <div className="flex items-center justify-between border-b border-border pb-2">
                  <h2 className="text-sm font-semibold capitalize text-foreground">{slot}</h2>
                  <button
                    type="button"
                    onClick={() => setAddSlot(slot)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" /> Add
                  </button>
                </div>

                {list.length === 0 ? (
                  <p className="py-6 text-center text-xs text-muted-foreground">
                    Nothing planned yet for {slot}.
                  </p>
                ) : (
                  <div className="space-y-2.5">
                    {list.map((pm) => (
                      <div
                        key={pm.id}
                        className="rounded-xl border border-border bg-background/70 p-3 flex items-start justify-between gap-2"
                      >
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-foreground truncate">{pm.title}</p>
                          <p className="text-[11px] text-muted-foreground tabular-nums">
                            {pm.calories} kcal · P {pm.protein}g
                          </p>
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            title="Duplicate to next day"
                            aria-label={`Duplicate ${pm.title}`}
                            onClick={() => {
                              const nextDay = DAYS[(DAYS.indexOf(selectedDay) + 1) % DAYS.length];
                              addPlannedMeal({ ...pm, dayOfWeek: nextDay });
                              addToast({
                                type: "success",
                                title: `Copied to ${nextDay}`,
                              });
                            }}
                            className="p-1 text-muted-foreground hover:text-foreground cursor-pointer"
                          >
                            <Copy className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            aria-label={`Remove ${pm.title}`}
                            onClick={() => removePlannedMeal(pm.id)}
                            className="p-1 text-destructive hover:bg-destructive/10 rounded cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Grocery List */}
        <div className="lg:col-span-4 editorial-card p-5 space-y-4">
          <div className="flex items-center gap-2">
            <ShoppingBasket className="h-5 w-5 text-primary" />
            <h2 className="font-display text-xl font-semibold text-foreground">
              Weekly Grocery List
            </h2>
          </div>
          <p className="text-xs text-muted-foreground">
            Combined from planned meals with documented ingredients ({groceryList.length} items).
          </p>

          {groceryList.length === 0 ? (
            <p className="text-xs text-muted-foreground py-4">
              Add planned meals with ingredient records to populate your grocery list.
            </p>
          ) : (
            <ul className="space-y-2 text-xs">
              {groceryList.map((g) => (
                <li
                  key={g.name}
                  className="flex items-center justify-between rounded-xl bg-secondary/60 px-3 py-2"
                >
                  <span className="font-semibold text-foreground">{g.name}</span>
                  <span className="text-muted-foreground tabular-nums">
                    {g.count}× ({g.servings[0]})
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Add to Plan Modal */}
      <Dialog
        isOpen={!!addSlot}
        onClose={() => setAddSlot(null)}
        title={`Plan ${addSlot || "meal"} for ${selectedDay}`}
      >
        <div className="space-y-4">
          <div className="inline-flex rounded-xl bg-secondary p-1 gap-1">
            <button
              type="button"
              onClick={() => setSourceTab("scenarios")}
              className={clsx(
                "rounded-lg px-3 py-1 text-xs font-semibold cursor-pointer",
                sourceTab === "scenarios" ? "bg-card text-foreground" : "text-muted-foreground"
              )}
            >
              25 Scenarios
            </button>
            <button
              type="button"
              onClick={() => setSourceTab("foods")}
              className={clsx(
                "rounded-lg px-3 py-1 text-xs font-semibold cursor-pointer",
                sourceTab === "foods" ? "bg-card text-foreground" : "text-muted-foreground"
              )}
            >
              Reference Foods
            </button>
          </div>

          <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
            {sourceTab === "scenarios"
              ? NUTRITION_SCENARIOS.map((sc) => (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => {
                      if (!addSlot) return;
                      addPlannedMeal({
                        dayOfWeek: selectedDay,
                        mealType: addSlot,
                        title: sc.title,
                        calories: sc.calories,
                        protein: sc.protein_g,
                        carbs: sc.carbs_g,
                        fat: sc.fat_g,
                        fiber: sc.fiber_g,
                        imageUrl: sc.imageUrl,
                        ingredients: sc.items.map((i) => ({ name: i.name, serving: i.serving })),
                      });
                      setAddSlot(null);
                    }}
                    className="w-full rounded-xl border border-border bg-card hover:bg-secondary p-3 text-left text-xs flex items-center justify-between gap-2 cursor-pointer"
                  >
                    <span className="font-semibold text-foreground truncate">{sc.title}</span>
                    <span className="text-muted-foreground shrink-0 tabular-nums">{sc.calories} kcal</span>
                  </button>
                ))
              : BASE_FOOD_RECORDS.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => {
                      if (!addSlot) return;
                      addPlannedMeal({
                        dayOfWeek: selectedDay,
                        mealType: addSlot,
                        title: f.name,
                        calories: f.calories,
                        protein: f.protein_g,
                        carbs: f.carbs_g,
                        fat: f.fat_g,
                        fiber: f.fiber_g,
                        imageUrl: f.imageUrl,
                        ingredients: [{ name: f.name, serving: f.serving }],
                      });
                      setAddSlot(null);
                    }}
                    className="w-full rounded-xl border border-border bg-card hover:bg-secondary p-3 text-left text-xs flex items-center justify-between gap-2 cursor-pointer"
                  >
                    <span className="font-semibold text-foreground truncate">{f.name}</span>
                    <span className="text-muted-foreground shrink-0 tabular-nums">{f.calories} kcal</span>
                  </button>
                ))}
          </div>
        </div>
      </Dialog>
    </div>
  );
};
