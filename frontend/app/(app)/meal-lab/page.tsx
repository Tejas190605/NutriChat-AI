import React from "react";
import type { Metadata } from "next";
import { MealLabClient } from "@/components/lab/MealLabClient";

export const metadata: Metadata = {
  title: "Meal Lab & Portion Simulator",
  description:
    "Assemble custom meals with gram & household unit sliders, cooking oil calibration, and 25 interactive nutrition scenarios.",
};

export default function MealLabPage() {
  return <MealLabClient />;
}
