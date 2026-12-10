import React from "react";
import { PublicHeader } from "@/components/layout/PublicHeader";
import { PublicFooter } from "@/components/layout/PublicFooter";
import { LandingShowcase } from "@/components/landing/LandingShowcase";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <PublicHeader />
      <main className="flex-1">
        <LandingShowcase />
      </main>
      <PublicFooter />
    </div>
  );
}
