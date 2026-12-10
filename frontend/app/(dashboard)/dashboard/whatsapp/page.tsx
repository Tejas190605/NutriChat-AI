import React from "react";
import { WhatsAppSimulator } from "@/components/whatsapp/WhatsAppSimulator";

export default function DashboardWhatsAppPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="font-display text-3xl font-semibold text-foreground">
          WhatsApp Assistant Workflow Demo
        </h1>
        <p className="text-xs text-muted-foreground">
          Interactive simulation of NutriChat&apos;s Meta Cloud API webhook conversation loop.
        </p>
      </div>
      <WhatsAppSimulator />
    </div>
  );
}
