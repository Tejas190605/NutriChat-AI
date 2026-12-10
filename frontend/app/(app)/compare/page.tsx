import React, { Suspense } from "react";
import type { Metadata } from "next";
import { CompareWorkspace } from "@/components/compare/CompareWorkspace";

export const metadata: Metadata = {
  title: "Compare Meals, Foods & Days",
  description:
    "Side-by-side comparison of meals, normalized 100g foods, and full diary days with neutral nutritional trade-offs.",
};

export default function ComparePage() {
  return (
    <Suspense fallback={<div className="py-12 text-center text-xs text-muted-foreground">Loading comparison workspace...</div>}>
      <CompareWorkspace />
    </Suspense>
  );
}
