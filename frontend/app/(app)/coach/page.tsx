import React from "react";
import type { Metadata } from "next";
import { CoachClient } from "@/components/coach/CoachClient";

export const metadata: Metadata = {
  title: "Ask NutriChat",
  description: "Conversational nutrition insight assistant grounded in your logged meals and targets.",
};

export default function CoachPage() {
  return <CoachClient />;
}
