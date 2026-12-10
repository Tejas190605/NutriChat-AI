import React, { Suspense } from "react";
import { FoodExplorer } from "@/components/foods/FoodExplorer";

export default function DashboardNutritionAliasPage() {
  return (
    <Suspense fallback={<div className="py-12 text-center text-xs text-muted-foreground">Loading foods...</div>}>
      <FoodExplorer />
    </Suspense>
  );
}
