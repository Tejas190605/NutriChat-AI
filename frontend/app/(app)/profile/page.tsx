import React from "react";
import type { Metadata } from "next";
import { ProfileOnboardingClient } from "@/components/settings/ProfileOnboardingClient";

export const metadata: Metadata = {
  title: "Personal Preferences",
  description: "Optional display preferences, units, and cuisine settings.",
};

export default function ProfilePage() {
  return <ProfileOnboardingClient />;
}
