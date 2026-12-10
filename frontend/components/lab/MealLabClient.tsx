"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, FlaskConical, Search, Sparkles } from "lucide-react";
import { NUTRITION_SCENARIOS } from "@/lib/demo-nutrition-data";
import { PortionLab } from "@/components/lab/PortionLab";
import { FoodImage } from "@/components/ui/FoodImage";
import { Badge } from "@/components/ui/badge";
import { DemoDisclosure } from "@/components/ui/DemoDisclosure";
import { clsx } from "clsx";

const CATEGORIES = [
  "All",
  "Breakfast",
  "Lunch",
  "Dinner",
  "Snack",
  "Workout",
  "Hydration",
  "Analysis",
  "Indian",
  "Vegan",
  "High-Protein",
];

export const MealLabClient: React.FC = () => {
  const [tab, setTab] = useState<"portion-lab" | "scenarios">("portion-lab");
  const [category, setCategory] = useState<string>("All");
  const [search, setSearch] = useState("");

  const filteredScenarios = useMemo(() => {
    const q = search.trim().toLowerCase();
    return NUTRITION_SCENARIOS.filter((s) => {
      const catMatch =
        category === "All" ||
        s.category === category ||
        s.dietaryTags.some((t) => t.toLowerCase() === category.toLowerCase());
      const qMatch =
        !q ||
        s.title.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q) ||
        s.id.toLowerCase().includes(q);
      return catMatch && qMatch;
    });
  }, [category, search]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <DemoDisclosure variant="demo" />
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-foreground">
            Meal Lab &amp; Portion Simulator
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl">
            Build custom plates with live gram &amp; cooking-oil scaling, or explore all 25 curated
            Indian and international nutrition scenarios.
          </p>
        </div>

        <div className="inline-flex rounded-2xl border border-border bg-card p-1 gap-1 self-start">
          <button
            type="button"
            onClick={() => setTab("portion-lab")}
            className={clsx(
              "inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition-colors cursor-pointer",
              tab === "portion-lab"
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <FlaskConical className="h-3.5 w-3.5" /> Portion Lab
          </button>
          <button
            type="button"
            onClick={() => setTab("scenarios")}
            className={clsx(
              "inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition-colors cursor-pointer",
              tab === "scenarios"
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <Sparkles className="h-3.5 w-3.5" /> 25 Meal Scenarios
          </button>
        </div>
      </div>

      {tab === "portion-lab" ? (
        <PortionLab />
      ) : (
        <div className="space-y-5">
          {/* Search & Category Chips */}
          <div className="editorial-card p-4 space-y-3">
            <div className="relative max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search scenarios (e.g., dosa, rajma, NC-10, vegan)..."
                aria-label="Search nutrition scenarios"
                className="h-10 w-full rounded-xl border border-input bg-card pl-9 pr-3 text-xs text-foreground focus:border-ring focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap gap-1.5">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCategory(c)}
                  className={clsx(
                    "rounded-full px-3 py-1 text-xs font-semibold border transition-colors cursor-pointer",
                    category === c
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-secondary/60 text-muted-foreground border-border hover:text-foreground"
                  )}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          {/* 25 Scenarios Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredScenarios.map((sc) => (
              <Link
                key={sc.id}
                href={`/meal-lab/${sc.id}`}
                className="group editorial-card overflow-hidden flex flex-col justify-between hover:shadow-elevated transition-shadow"
              >
                <div>
                  <div className="relative h-44 w-full">
                    <FoodImage src={sc.imageUrl} alt={sc.title} className="h-full w-full" />
                    <div className="absolute top-3 left-3 flex gap-1.5">
                      <Badge variant="neutral" className="bg-card/90 backdrop-blur-sm">
                        {sc.id}
                      </Badge>
                      <Badge variant="success" className="bg-card/90 backdrop-blur-sm">
                        {sc.category}
                      </Badge>
                    </div>
                  </div>
                  <div className="p-4 space-y-2">
                    <h3 className="font-display text-lg font-semibold text-foreground line-clamp-1">
                      {sc.title}
                    </h3>
                    <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                      {sc.description}
                    </p>
                  </div>
                </div>

                <div className="px-4 pb-4 pt-2 border-t border-border/60 flex items-center justify-between text-xs tabular-nums">
                  <span className="font-semibold text-foreground">
                    {sc.calories} kcal · {sc.protein_g}g P
                  </span>
                  <span className="inline-flex items-center gap-1 text-primary font-semibold">
                    Explore <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
