import React, { Suspense } from "react";
import type { Metadata } from "next";
import { FoodExplorer } from "@/components/foods/FoodExplorer";

export const metadata: Metadata = {
  title: "Explore Foods",
  description:
    "Browse 30 unique base foods and 105 portion-variant nutrition records with Indian and international dishes.",
};

export default function FoodsPage() {
  return (
    <Suspense fallback={<div className="py-12 text-center text-xs text-muted-foreground">Loading food catalog...</div>}>
      <FoodExplorer />
    </Suspense>
  );
}
