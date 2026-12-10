import React from "react";
import type { Metadata } from "next";
import { DiaryClient } from "@/components/diary/DiaryClient";

export const metadata: Metadata = {
  title: "Food Diary",
  description: "Daily meal timeline, portion edits, meal copying, and CSV export.",
};

export default function DiaryPage() {
  return <DiaryClient />;
}
