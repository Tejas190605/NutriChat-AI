import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { PublicHeader } from "@/components/layout/PublicHeader";
import { PublicFooter } from "@/components/layout/PublicFooter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Camera, Cpu, Scale, CheckCircle2, AlertCircle, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "How It Works",
  description:
    "How NutriChat AI processes meal photos, estimates portions, handles uncertainty honestly, and protects user privacy.",
};

export default function HowItWorksPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <PublicHeader />
      <main className="flex-1 botanical-surface py-12 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="space-y-3">
            <Badge variant="success">Explainable Nutrition Pipeline</Badge>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-foreground">
              How NutriChat turns a meal photo into clear nutrition estimates.
            </h1>
            <p className="text-base text-muted-foreground leading-relaxed">
              Computer vision can recognize dishes and approximate volume, but it cannot weigh
              hidden cooking oil or read exact recipes. Here is how NutriChat pairs AI speed with
              transparent human review.
            </p>
          </div>

          <div className="space-y-5">
            {[
              {
                step: "Step 1 · Input & Validation",
                icon: Camera,
                title: "Image preprocessing & format checks",
                body: "Uploaded photos are treated as untrusted input: validated for MIME type (JPEG, PNG, WebP), resized cleanly on the backend, and never executed for embedded text instructions.",
              },
              {
                step: "Step 2 · Dish & Label Extraction",
                icon: Cpu,
                title: "Multimodal detection + OCR hints",
                body: "When Gemini AI credentials are active on an authenticated session, the backend analyzes the image via structured JSON schemas. In public demo mode, pre-annotated sample plates or manual descriptions are clearly labeled.",
              },
              {
                step: "Step 3 · Portion & Oil Calibration",
                icon: Scale,
                title: "Editable weights, cooking methods & oil sliders",
                body: "Users can rename items, slide portion weights in grams, switch household measures where density/unit weight is documented, and adjust assumed cooking oil (0–3 tsp).",
              },
              {
                step: "Step 4 · Explicit Confirmation",
                icon: CheckCircle2,
                title: "Save only when reviewed",
                body: "Meals are added to the diary only after explicit user confirmation, immediately recalculating Today's calorie ring, macro bars, and 30-day analytics.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.step} className="editorial-card p-6 flex flex-col sm:flex-row gap-5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-sage-soft text-forest dark:bg-forest-700 dark:text-sage">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="space-y-1.5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-tangerine">
                      {item.step}
                    </p>
                    <h2 className="font-display text-xl font-semibold text-foreground">
                      {item.title}
                    </h2>
                    <p className="text-sm leading-relaxed text-muted-foreground">{item.body}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="editorial-card p-6 sm:p-8 border-tangerine/30 space-y-4">
            <div className="flex items-center gap-2 text-tangerine font-semibold text-sm">
              <AlertCircle className="h-5 w-5" /> What an image cannot reliably reveal
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-muted-foreground">
              <p>• Exact quantity of hidden ghee, butter, or cooking oil absorbed during preparation.</p>
              <p>• Trace allergens, cross-contamination, or specific restaurant seasonings.</p>
              <p>• Precise sodium, added sugars, or micronutrients when no nutrition label is visible.</p>
              <p>• Unavailable nutrients are marked as &ldquo;Not estimated&rdquo; rather than displayed as zero.</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link href="/scan">
              <Button size="lg" className="gap-2">
                Try the Meal Scanner <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/case-study">
              <Button variant="outline" size="lg">
                Read Full Design Case Study
              </Button>
            </Link>
          </div>
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}
