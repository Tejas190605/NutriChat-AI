import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { PublicHeader } from "@/components/layout/PublicHeader";
import { PublicFooter } from "@/components/layout/PublicFooter";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "NutriChat AI Privacy Policy covering demo data, uploaded food photos, and account handling.",
};

export default function PrivacyPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <PublicHeader />
      <main className="flex-1 py-12">
        <article className="mx-auto max-w-3xl px-4 sm:px-6 editorial-card p-8 space-y-6 text-sm leading-relaxed text-muted-foreground">
          <div className="border-b border-border pb-4">
            <h1 className="font-display text-3xl font-semibold text-foreground">Privacy Policy</h1>
            <p className="text-xs mt-1">Last updated: December 2026</p>
          </div>
          <section className="space-y-2">
            <h2 className="font-display text-lg font-semibold text-foreground">1. Demo vs Authenticated Data</h2>
            <p>
              When you explore NutriChat AI in Guest Demo mode, synthetic meal logs, portion
              adjustments, and preferences are stored only in your browser&apos;s localStorage and are
              never transmitted to shared user databases.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="font-display text-lg font-semibold text-foreground">2. Uploaded Meal Photos &amp; AI Processing</h2>
            <p>
              When signed into a live backend session, uploaded meal photos are preprocessed and
              processed solely to extract dish and nutrition estimates. Uploaded images are scoped
              to your authenticated user ID and are not shared publicly.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="font-display text-lg font-semibold text-foreground">3. Informational Boundary</h2>
            <p>
              NutriChat AI provides educational nutrition estimates for self-tracking and portfolio
              demonstration. It does not provide medical advice, clinical diagnosis, or dietary
              treatment.
            </p>
          </section>
          <div className="pt-4 border-t border-border flex gap-4 text-xs">
            <Link href="/terms" className="text-primary hover:underline">Terms of Service</Link>
            <Link href="/data-deletion" className="text-primary hover:underline">Data Deletion Instructions</Link>
          </div>
        </article>
      </main>
      <PublicFooter />
    </div>
  );
}
