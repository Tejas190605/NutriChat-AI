import React from "react";
import type { Metadata } from "next";
import { MealScanner } from "@/components/scanner/MealScanner";

export const metadata: Metadata = {
  title: "AI Meal Scanner",
  description:
    "Interactive AI meal scanner with pre-annotated Indian & global plates, portion weight sliders, and cooking oil calibration.",
};

export default function ScanPage() {
  return <MealScanner />;
}
