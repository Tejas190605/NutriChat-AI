"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, Heart, Plus, Search } from "lucide-react";
import { BASE_FOOD_RECORDS, FOOD_REFERENCE_ITEMS } from "@/lib/demo-nutrition-data";
import { FoodImage } from "@/components/ui/FoodImage";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DemoDisclosure } from "@/components/ui/DemoDisclosure";
import { useNutritionState } from "@/contexts/NutritionStateContext";
import { useNotification } from "@/contexts/NotificationContext";
import { clsx } from "clsx";

export const FoodExplorer: React.FC = () => {
  const searchParams = useSearchParams();
  const initialQ = searchParams.get("q") || "";

  const {
    favoriteFoodIds,
    toggleFavoriteFood,
    recentFoodIds,
    selectedDate,
    addMeal,
  } = useNutritionState();
  const { addToast } = useNotification();

  const [viewMode, setViewMode] = useState<"base" | "variants">("base");
  const [query, setQuery] = useState(initialQ);
  const [category, setCategory] = useState("All");
  const [cuisine, setCuisine] = useState("All");
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [sortBy, setSortBy] = useState<"name" | "calories" | "protein" | "fiber">("name");

  const sourceList = useMemo(() => {
    if (viewMode === "base") {
      return BASE_FOOD_RECORDS.map((b) => ({
        ...b,
        baseId: b.id,
        linkId: b.id,
      }));
    }
    return FOOD_REFERENCE_ITEMS.map((v) => ({
      ...v,
      linkId: v.id,
    }));
  }, [viewMode]);

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(BASE_FOOD_RECORDS.map((b) => b.category)))],
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return sourceList
      .filter((item) => {
        if (category !== "All" && item.category !== category) return false;
        if (cuisine !== "All" && item.cuisine !== cuisine) return false;
        if (onlyFavorites && !favoriteFoodIds.includes(item.linkId) && !favoriteFoodIds.includes(item.baseId)) {
          return false;
        }
        if (q && !item.name.toLowerCase().includes(q) && !item.category.toLowerCase().includes(q)) {
          return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === "calories") return b.calories - a.calories;
        if (sortBy === "protein") return b.protein_g - a.protein_g;
        if (sortBy === "fiber") return b.fiber_g - a.fiber_g;
        return a.name.localeCompare(b.name);
      });
  }, [sourceList, category, cuisine, onlyFavorites, favoriteFoodIds, query, sortBy]);

  const handleQuickAdd = async (item: (typeof filtered)[number]) => {
    await addMeal({
      dayKey: selectedDate,
      meal_name: item.name,
      meal_type: "snack",
      timestamp: new Date().toISOString(),
      calories: item.calories,
      protein: item.protein_g,
      carbs: item.carbs_g,
      fat: item.fat_g,
      fiber: item.fiber_g,
      source: "manual",
      provenance: "database",
      imageUrl: item.imageUrl,
    });
    addToast({
      type: "success",
      title: "Added to diary",
      description: `${item.name} (${item.calories} kcal) logged for ${selectedDate}.`,
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <DemoDisclosure
            variant="demo"
            text="30 unique base foods · 105 portion-variant catalog entries · USDA & Indian reference estimates"
          />
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-foreground">
            Food Reference Explorer
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl">
            Search normalized base foods or inspect all 105 portion variants. Scale servings cleanly
            or log items straight into your diary.
          </p>
        </div>

        <div className="inline-flex rounded-2xl border border-border bg-card p-1 gap-1 self-start">
          <button
            type="button"
            onClick={() => setViewMode("base")}
            className={clsx(
              "rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer",
              viewMode === "base"
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            Unique Foods ({BASE_FOOD_RECORDS.length})
          </button>
          <button
            type="button"
            onClick={() => setViewMode("variants")}
            className={clsx(
              "rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer",
              viewMode === "variants"
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            Portion Variants ({FOOD_REFERENCE_ITEMS.length})
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="editorial-card p-4 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-5 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search dal, paneer, dosa, salmon, oats..."
              aria-label="Search foods"
              className="h-10 w-full rounded-xl border border-input bg-card pl-9 pr-3 text-xs text-foreground focus:border-ring focus:outline-none"
            />
          </div>

          <div className="md:col-span-3">
            <select
              aria-label="Filter by cuisine"
              value={cuisine}
              onChange={(e) => setCuisine(e.target.value)}
              className="h-10 w-full rounded-xl border border-input bg-card px-3 text-xs text-foreground"
            >
              <option value="All">All Cuisines</option>
              <option value="Indian">Indian</option>
              <option value="International">International</option>
              <option value="Universal">Universal</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <select
              aria-label="Sort foods"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="h-10 w-full rounded-xl border border-input bg-card px-3 text-xs text-foreground"
            >
              <option value="name">Sort: Name</option>
              <option value="protein">Sort: Protein</option>
              <option value="calories">Sort: Calories</option>
              <option value="fiber">Sort: Fiber</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <Button
              type="button"
              variant={onlyFavorites ? "primary" : "outline"}
              className="w-full h-10 gap-1.5 text-xs"
              onClick={() => setOnlyFavorites((f) => !f)}
            >
              <Heart className={clsx("h-3.5 w-3.5", onlyFavorites && "fill-current")} /> Favorites
            </Button>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={clsx(
                "rounded-full px-3 py-1 text-xs font-semibold border transition-colors cursor-pointer",
                category === cat
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-secondary/60 text-muted-foreground border-border hover:text-foreground"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {recentFoodIds.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 text-[11px] text-muted-foreground pt-1 border-t border-border">
            <span className="font-semibold text-foreground">Recently viewed:</span>
            {recentFoodIds.slice(0, 4).map((id) => {
              const found =
                BASE_FOOD_RECORDS.find((b) => b.id === id) ||
                FOOD_REFERENCE_ITEMS.find((f) => f.id === id);
              if (!found) return null;
              return (
                <Link
                  key={id}
                  href={`/foods/${found.id}`}
                  className="rounded-full bg-secondary px-2.5 py-0.5 hover:bg-sage-soft text-foreground"
                >
                  {found.name}
                </Link>
              );
            })}
          </div>
        )}
      </div>

      {/* Results Count */}
      <p className="text-xs text-muted-foreground">
        Showing <strong className="text-foreground">{filtered.length}</strong> entries
      </p>

      {/* Food Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((item) => {
          const isFav =
            favoriteFoodIds.includes(item.linkId) || favoriteFoodIds.includes(item.baseId);
          return (
            <div key={item.linkId} className="group editorial-card overflow-hidden flex flex-col justify-between">
              <div>
                <div className="relative h-40 w-full">
                  <FoodImage src={item.imageUrl} alt={item.name} className="h-full w-full" />
                  <button
                    type="button"
                    onClick={() => toggleFavoriteFood(item.linkId)}
                    aria-label={isFav ? `Remove ${item.name} from favorites` : `Favorite ${item.name}`}
                    className="absolute top-3 right-3 rounded-full bg-card/90 backdrop-blur-sm p-2 text-foreground border border-border shadow-soft cursor-pointer"
                  >
                    <Heart
                      className={clsx(
                        "h-4 w-4",
                        isFav ? "fill-tangerine text-tangerine" : "text-muted-foreground"
                      )}
                    />
                  </button>
                  <div className="absolute bottom-2.5 left-2.5 flex gap-1.5">
                    <Badge variant="neutral" className="bg-card/90 backdrop-blur-sm text-[10px]">
                      {item.category}
                    </Badge>
                    <Badge variant="info" className="bg-card/90 backdrop-blur-sm text-[10px]">
                      {item.cuisine}
                    </Badge>
                  </div>
                </div>

                <div className="p-4 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-display text-lg font-semibold text-foreground leading-snug">
                      {item.name}
                    </h3>
                    <span className="shrink-0 font-bold text-sm text-tangerine tabular-nums">
                      {item.calories} kcal
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">Serving: {item.serving}</p>
                  <div className="flex items-center gap-3 text-[11px] text-muted-foreground tabular-nums pt-1">
                    <span>P {item.protein_g}g</span>
                    <span>C {item.carbs_g}g</span>
                    <span>F {item.fat_g}g</span>
                    <span>Fiber {item.fiber_g}g</span>
                  </div>
                </div>
              </div>

              <div className="px-4 pb-4 pt-2 border-t border-border/60 flex items-center justify-between gap-2">
                <Button
                  type="button"
                  size="sm"
                  variant="secondary"
                  onClick={() => handleQuickAdd(item)}
                  className="gap-1 text-xs"
                >
                  <Plus className="h-3.5 w-3.5" /> Add
                </Button>
                <Link
                  href={`/foods/${item.linkId}`}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                >
                  Details &amp; Scale <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
