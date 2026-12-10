import React from "react";
import type { Metadata } from "next";
import { AnalyticsStudio } from "@/components/analytics/AnalyticsStudio";

export const metadata: Metadata = {
  title: "Nutrition Analytics",
  description:
    "12 interactive nutrition analytics charts across 7-day, 14-day, and 30-day windows with CSV export and accessible table views.",
};

export default function AnalyticsPage() {
  return <AnalyticsStudio />;
}
