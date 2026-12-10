import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { PublicHeader } from "@/components/layout/PublicHeader";
import { PublicFooter } from "@/components/layout/PublicFooter";

export const metadata: Metadata = {
  title: "Data Deletion Instructions",
  description: "How to clear local NutriChat AI demo data or request deletion of an authenticated account.",
};

export default function DataDeletionPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <PublicHeader />
      <main className="flex-1 py-12">
        <article className="mx-auto max-w-3xl px-4 sm:px-6 editorial-card p-8 space-y-6 text-sm leading-relaxed text-muted-foreground">
          <div className="border-b border-border pb-4">
            <h1 className="font-display text-3xl font-semibold text-foreground">
              User Data Deletion Instructions
            </h1>
            <p className="text-xs mt-1">Meta Developer Compliance &amp; Local Demo Controls</p>
          </div>
          <section className="space-y-2">
            <h2 className="font-display text-lg font-semibold text-foreground">1. Clear Guest Demo Storage</h2>
            <p>
              Use the <strong>Reset Demo</strong> action in Settings or on the Today workspace to
              clear all browser-stored demo meals, planner entries, and preferences immediately.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="font-display text-lg font-semibold text-foreground">2. Reset WhatsApp Session</h2>
            <p>
              In a live WhatsApp thread, sending <code>/reset</code> clears active onboarding state
              cached in Redis.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="font-display text-lg font-semibold text-foreground">3. Complete Account Deletion</h2>
            <p>
              To request full deletion of an authenticated backend account, profile, and logged
              meal entries, email <code>support@nutrichat.example</code> with your registered account
              email or phone number.
            </p>
          </section>
          <div className="pt-4 border-t border-border flex gap-4 text-xs">
            <Link href="/privacy" className="text-primary hover:underline">Privacy Policy</Link>
            <Link href="/terms" className="text-primary hover:underline">Terms of Service</Link>
          </div>
        </article>
      </main>
      <PublicFooter />
    </div>
  );
}
