import React from "react";
import type { Metadata } from "next";
import { PlannerClient } from "@/components/planner/PlannerClient";

export const metadata: Metadata = {
  title: "Weekly Meal Planner",
  description: "Plan meals across a 7-day calendar and build an aggregated grocery list.",
};

export default function PlannerPage() {
  return <PlannerClient />;
}
