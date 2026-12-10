import React from "react";
import type { Metadata } from "next";
import { ProgressClient } from "@/components/progress/ProgressClient";

export const metadata: Metadata = {
  title: "Progress & Weight History",
  description: "Follow multi-week logging consistency and optional body weight check-ins.",
};

export default function ProgressPage() {
  return <ProgressClient />;
}
