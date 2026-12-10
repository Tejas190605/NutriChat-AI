"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle2, Info, Target } from "lucide-react";
import { useNutritionState } from "@/contexts/NutritionStateContext";
import { useNotification } from "@/contexts/NotificationContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DemoDisclosure } from "@/components/ui/DemoDisclosure";

export const GoalsClient: React.FC = () => {
  const { activeProfile, updateProfileTargets, resetDemo, isDemoMode } = useNutritionState();
  const { addToast } = useNotification();

  const [calories, setCalories] = useState(String(activeProfile.calorieTarget));
  const [protein, setProtein] = useState(String(activeProfile.proteinTarget));
  const [carbs, setCarbs] = useState(String(activeProfile.carbsTarget));
  const [fat, setFat] = useState(String(activeProfile.fatTarget));
  const [fiber, setFiber] = useState(String(activeProfile.fiberTarget));
  const [hydration, setHydration] = useState(String(activeProfile.hydrationTargetMl));

  useEffect(() => {
    setCalories(String(activeProfile.calorieTarget));
    setProtein(String(activeProfile.proteinTarget));
    setCarbs(String(activeProfile.carbsTarget));
    setFat(String(activeProfile.fatTarget));
    setFiber(String(activeProfile.fiberTarget));
    setHydration(String(activeProfile.hydrationTargetMl));
  }, [activeProfile]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfileTargets({
      calorieTarget: Math.max(800, Number(calories) || 2100),
      proteinTarget: Math.max(20, Number(protein) || 130),
      carbsTarget: Math.max(20, Number(carbs) || 230),
      fatTarget: Math.max(15, Number(fat) || 68),
      fiberTarget: Math.max(5, Number(fiber) || 30),
      hydrationTargetMl: Math.max(500, Number(hydration) || 2500),
    });
    addToast({
      type: "success",
      title: "Targets updated",
      description: "Today dashboard and Analytics now reflect your updated goals.",
    });
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="space-y-1.5">
        <DemoDisclosure variant={isDemoMode ? "demo" : "insights"} />
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-foreground">
          Nutrition Targets
        </h1>
        <p className="text-xs sm:text-sm text-muted-foreground">
          Customize daily reference targets for <strong>{activeProfile.name}</strong>. NutriChat
          never auto-prescribes restrictive calorie floors.
        </p>
      </div>

      <form onSubmit={handleSave} className="editorial-card p-6 space-y-5">
        <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <Target className="h-4 w-4 text-primary" /> Daily Energy &amp; Macronutrient Budgets
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <Input
            label="Daily Energy Target (kcal)"
            type="number"
            min={800}
            max={6000}
            value={calories}
            onChange={(e) => setCalories(e.target.value)}
            required
          />
          <Input
            label="Protein Target (g)"
            type="number"
            min={20}
            max={400}
            value={protein}
            onChange={(e) => setProtein(e.target.value)}
            required
          />
          <Input
            label="Carbohydrates Target (g)"
            type="number"
            min={20}
            max={800}
            value={carbs}
            onChange={(e) => setCarbs(e.target.value)}
            required
          />
          <Input
            label="Dietary Fat Target (g)"
            type="number"
            min={15}
            max={300}
            value={fat}
            onChange={(e) => setFat(e.target.value)}
            required
          />
          <Input
            label="Dietary Fiber Target (g)"
            type="number"
            min={5}
            max={100}
            value={fiber}
            onChange={(e) => setFiber(e.target.value)}
            required
          />
          <Input
            label="Hydration Goal (ml)"
            type="number"
            min={500}
            max={6000}
            step={250}
            value={hydration}
            onChange={(e) => setHydration(e.target.value)}
            required
          />
        </div>

        <div className="rounded-xl bg-secondary/70 p-3.5 text-xs text-muted-foreground flex items-start gap-2">
          <Info className="h-4 w-4 text-primary shrink-0 mt-0.5" />
          <span>
            These targets serve as visual reference markers across your Today ring and Analytics
            charts. Consult a registered dietitian for individualized clinical targets.
          </span>
        </div>

        <div className="flex flex-wrap justify-between gap-3 pt-2">
          {isDemoMode && (
            <Button type="button" variant="outline" onClick={resetDemo}>
              Restore Default Targets
            </Button>
          )}
          <Button type="submit" className="gap-2 ml-auto">
            <CheckCircle2 className="h-4 w-4" /> Save Targets
          </Button>
        </div>
      </form>
    </div>
  );
};
