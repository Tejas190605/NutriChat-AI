import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { PublicHeader } from "@/components/layout/PublicHeader";
import { PublicFooter } from "@/components/layout/PublicFooter";
import { FoodImage } from "@/components/ui/FoodImage";
import { Button } from "@/components/ui/button";
import {
  Camera,
  FlaskConical,
  BarChart3,
  BookOpen,
  GitCompare,
  CalendarDays,
  MessageCircleHeart,
  MessageSquare,
  ArrowRight,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Features",
  description:
    "Explore NutriChat AI capabilities: interactive AI meal scanner, Portion Lab, 25 nutrition scenarios, 30-day analytics, meal planner, and WhatsApp workflow demo.",
};

const FEATURES = [
  {
    title: "Flagship AI Meal Scanner",
    desc: "Upload a photo, use a mobile camera, or inspect pre-annotated plates with synchronized dish markers, oil adjustments, and clear uncertainty notes.",
    href: "/scan",
    icon: Camera,
    img: "/media/foods/dal-rice.webp",
  },
  {
    title: "Portion Lab & 25 Meal Scenarios",
    desc: "Assemble meals from searchable ingredients, switch between grams, pieces, cups, and bowls, and explore 25 curated Indian & international meal cases.",
    href: "/meal-lab",
    icon: FlaskConical,
    img: "/media/foods/masala-dosa.webp",
  },
  {
    title: "12+ Interactive Analytics Charts",
    desc: "Inspect 7d, 14d, and 30d trends, logging heatmaps, target variance, and category splits — updated instantaneously from your shared diary state.",
    href: "/analytics",
    icon: BarChart3,
    img: "/media/foods/salmon-bowl.webp",
  },
  {
    title: "Visual Food Reference Explorer",
    desc: "Browse 30 unique base foods and 105+ portion-variant records with cuisine filters, nutrition sorting, and single-tap diary logging.",
    href: "/foods",
    icon: BookOpen,
    img: "/media/foods/oatmeal-berries.webp",
  },
  {
    title: "Meal, Food & Day Comparison",
    desc: "Compare two dishes, two meals, or two full days side by side with equal-weight (100g) normalization and neutral nutritional trade-offs.",
    href: "/compare",
    icon: GitCompare,
    img: "/media/foods/paneer-curry.webp",
  },
  {
    title: "Weekly Meal Planner & Grocery List",
    desc: "Plan breakfast, lunch, snacks, and dinner across a 7-day calendar with automatic ingredient aggregation while keeping planned and logged meals separate.",
    href: "/planner",
    icon: CalendarDays,
    img: "/media/foods/chicken-salad.webp",
  },
  {
    title: "Ask NutriChat Insight Assistant",
    desc: "Query your actual logged meals and macros with transparent deterministic calculations in demo mode or secure Gemini orchestration when configured.",
    href: "/coach",
    icon: MessageCircleHeart,
    img: "/media/foods/yogurt-berries.webp",
  },
  {
    title: "WhatsApp Workflow Simulator",
    desc: "Test the 7-step conversational meal logging loop built around NutriChat's HMAC-verified FastAPI webhook state machine.",
    href: "/whatsapp",
    icon: MessageSquare,
    img: "/media/foods/idli-sambar.webp",
  },
];

export default function FeaturesPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <PublicHeader />
      <main className="flex-1 botanical-surface py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-tangerine">
              Product Capabilities
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-foreground">
              Every tool designed around real plates, not spreadsheets.
            </h1>
            <p className="text-base text-muted-foreground leading-relaxed">
              From Indian home-cooked thalis to everyday training bowls, every module in NutriChat
              connects to a shared nutrition engine and updates consistently.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {FEATURES.map((f) => {
              const Icon = f.icon;
              return (
                <Link
                  key={f.href}
                  href={f.href}
                  className="group editorial-card overflow-hidden grid grid-cols-1 sm:grid-cols-5 hover:shadow-elevated transition-shadow"
                >
                  <FoodImage src={f.img} alt={f.title} className="sm:col-span-2 min-h-[170px]" />
                  <div className="sm:col-span-3 p-5 flex flex-col justify-between space-y-3">
                    <div className="space-y-2">
                      <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-sage-soft text-forest dark:bg-forest-700 dark:text-sage">
                        <Icon className="h-4 w-4" />
                      </div>
                      <h2 className="font-display text-xl font-semibold text-foreground">
                        {f.title}
                      </h2>
                      <p className="text-xs leading-relaxed text-muted-foreground">{f.desc}</p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
                      Open feature <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

          <div className="text-center pt-4">
            <Link href="/dashboard?demo=1">
              <Button size="lg" className="gap-2">
                Explore Live Workspace <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}
