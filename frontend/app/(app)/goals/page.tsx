import React from "react";
import type { Metadata } from "next";
import { GoalsClient } from "@/components/settings/GoalsClient";

export const metadata: Metadata = {
  title: "Nutrition Targets",
  description: "Edit user-defined daily calorie, macronutrient, fiber, and hydration targets.",
};

export default function GoalsPage() {
  return <GoalsClient />;
}
