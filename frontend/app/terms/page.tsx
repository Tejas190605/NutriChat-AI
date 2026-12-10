import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { PublicHeader } from "@/components/layout/PublicHeader";
import { PublicFooter } from "@/components/layout/PublicFooter";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "NutriChat AI Terms of Service and nutrition estimation disclaimers.",
};

export default function TermsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <PublicHeader />
      <main className="flex-1 py-12">
        <article className="mx-auto max-w-3xl px-4 sm:px-6 editorial-card p-8 space-y-6 text-sm leading-relaxed text-muted-foreground">
          <div className="border-b border-border pb-4">
            <h1 className="font-display text-3xl font-semibold text-foreground">Terms of Service</h1>
            <p className="text-xs mt-1">Last updated: December 2026</p>
          </div>
          <section className="space-y-2">
            <h2 className="font-display text-lg font-semibold text-foreground">1. Purpose &amp; Scope</h2>
            <p>
              NutriChat AI is an automated nutrition tracking and meal exploration application.
              Nutritional outputs generated from photos, reference entries, or conversational prompts
              are approximations and may vary with preparation methods and hidden ingredients.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="font-display text-lg font-semibold text-foreground">2. Not Medical Advice</h2>
            <p>
              NutriChat AI does not diagnose deficiencies, manage diabetes or eating disorders,
              identify allergens from photographs, or support medication dosing. Consult a qualified
              clinician or registered dietitian for clinical nutrition guidance.
            </p>
          </section>
          <div className="pt-4 border-t border-border flex gap-4 text-xs">
            <Link href="/privacy" className="text-primary hover:underline">Privacy Policy</Link>
            <Link href="/data-deletion" className="text-primary hover:underline">Data Deletion Instructions</Link>
          </div>
        </article>
      </main>
      <PublicFooter />
    </div>
  );
}
