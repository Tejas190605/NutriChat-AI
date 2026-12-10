import React from "react";
import type { Metadata } from "next";
import { SettingsClient } from "@/components/settings/SettingsClient";

export const metadata: Metadata = {
  title: "Settings",
  description: "Theme, reduced motion, demo reset, and privacy controls.",
};

export default function SettingsPage() {
  return <SettingsClient />;
}
