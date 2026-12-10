"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowUpRight,
  Heart,
  LayoutGrid,
  List as ListIcon,
  Plus,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import { BASE_FOOD_RECORDS, FOOD_REFERENCE_ITEMS } from "@/lib/demo-nutrition-data";
import { round1 } from "@/lib/nutrition-engine";
import { FoodImage } from "@/components/ui/FoodImage";
import { Button } from "@/components/ui/button";
import { Drawer } from "@/components/ui/drawer";
import { DemoDisclosure } from "@/components/ui/DemoDisclosure";
import { useNutritionState } from "@/contexts/NutritionStateContext";
import { useNotification } from "@/contexts/NotificationContext";
import { clsx } from "clsx";

const SUGGESTED_SEARCHES = ["Paneer", "Apple", "Banana", "Avocado", "Black Coffee", "Dal", "Dosa", "Salmon"];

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
  const [layoutMode, setLayoutMode] = useState<"grid" | "list">("grid");
  const [query, setQuery] = useState(initialQ);
  const [category, setCategory] = useState("All");
  const [cuisine, setCuisine] = useState("All");
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [sortBy, setSortBy] = useState<"name" | "calories" | "protein" | "fiber">("name");

  // Inline quick-adjust drawer state (adjust without page navigation)
  const [drawerItem, setDrawerItem] = useState<(typeof filtered)[number] | null>(null);
  const [drawerScale, setDrawerScale] = useState<number>(1);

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
      provenanceNote: undefined as string | undefined,
      linkId: v.id,
    }));
  }, [viewMode]);

  const categoryCounts = useMemo(() => {
    const counts = new Map<string, number>();
    sourceList.forEach((item) => counts.set(item.category, (counts.get(item.category) || 0) + 1));
    return [
      { name: "All", count: sourceList.length },
      ...Array.from(counts.entries()).map(([name, count]) => ({ name, count })),
    ];
  }, [sourceList]);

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

  const openQuickDrawer = (item: (typeof filtered)[number]) => {
    setDrawerItem(item);
    setDrawerScale(1);
  };

  const handleQuickAdd = async (item: (typeof filtered)[number], mult = 1) => {
    const cals = Math.round(item.calories * mult);
    const pro = round1(item.protein_g * mult);
    const carbs = round1(item.carbs_g * mult);
    const fat = round1(item.fat_g * mult);
    const fib = round1(item.fiber_g * mult);
    await addMeal({
      dayKey: selectedDate,
      meal_name: mult === 1 ? item.name : `${item.name} (${mult}x)`,
      meal_type: "snack",
      timestamp: new Date().toISOString(),
      calories: cals,
      protein: pro,
      carbs,
      fat,
      fiber: fib,
      source: "manual",
      provenance: "database",
      imageUrl: item.imageUrl,
    });
    addToast({
      type: "success",
      title: "Logged to diary",
      description: `${item.name} (${cals} kcal) saved for ${selectedDate}.`,
    });
    setDrawerItem(null);
  };

  return (
    <div className="space-y-7">
      {/* Editorial Marketplace Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-border pb-6">
        <div className="space-y-1.5">
          <DemoDisclosure
            variant="demo"
            text="30 verified base foods · 105 portion-scaled references · Accurate item-level imagery"
          />
          <h1 className="font-display text-3xl sm:text-5xl font-normal text-foreground tracking-tight">
            Culinary <span className="italic text-[#C85A24] dark:text-[#F49A55]">Food Index</span>
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl">
            Browse verified base ingredients with inline portion scaling and direct diary capture, or
            inspect all 105 portion-variant catalog entries.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="inline-flex rounded-full border border-border bg-card p-1 gap-1">
            <button
              type="button"
              onClick={() => setViewMode("base")}
              className={clsx(
                "rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
                viewMode === "base"
                  ? "bg-[#0F211B] text-[#FAF9F5] dark:bg-[#9AD18B] dark:text-[#0F211B]"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              Unique Foods ({BASE_FOOD_RECORDS.length})
            </button>
            <button
              type="button"
              onClick={() => setViewMode("variants")}
              className={clsx(
                "rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
                viewMode === "variants"
                  ? "bg-[#0F211B] text-[#FAF9F5] dark:bg-[#9AD18B] dark:text-[#0F211B]"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              Portion Variants ({FOOD_REFERENCE_ITEMS.length})
            </button>
          </div>

          <div className="inline-flex rounded-full border border-border bg-card p-1 gap-1">
            <button
              type="button"
              onClick={() => setLayoutMode("grid")}
              aria-label="Gallery view"
              className={clsx(
                "rounded-full p-1.5 cursor-pointer",
                layoutMode === "grid" ? "bg-secondary text-foreground" : "text-muted-foreground"
              )}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setLayoutMode("list")}
              aria-label="Compact list view"
              className={clsx(
                "rounded-full p-1.5 cursor-pointer",
                layoutMode === "list" ? "bg-secondary text-foreground" : "text-muted-foreground"
              )}
            >
              <ListIcon className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Split: Sticky Category Rail (Left) + Discovery Grid/List (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        {/* Sticky Botanical Category Rail */}
        <aside className="lg:col-span-3 lg:sticky lg:top-20 space-y-5">
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search apple, dal, paneer..."
              aria-label="Search foods"
              className="h-10 w-full rounded-full border border-border bg-card pl-10 pr-4 text-xs text-foreground focus:border-ring focus:outline-none"
            />
          </div>

          <div className="hidden sm:flex flex-wrap gap-1.5">
            {SUGGESTED_SEARCHES.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setQuery(s === query ? "" : s)}
                className={clsx(
                  "rounded-full px-2.5 py-1 text-[11px] font-medium border transition-colors cursor-pointer",
                  query.toLowerCase() === s.toLowerCase()
                    ? "bg-[#D96B27] text-white border-[#D96B27]"
                    : "bg-card border-border text-muted-foreground hover:text-foreground"
                )}
              >
                {s}
              </button>
            ))}
          </div>

          {/* Categories */}
          <div className="space-y-1">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground px-2 pb-1 hidden lg:block">
              Categories
            </p>
            <div className="flex lg:flex-col gap-1.5 overflow-x-auto pb-1 lg:pb-0">
              {categoryCounts.map((c) => (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => setCategory(c.name)}
                  className={clsx(
                    "flex items-center justify-between gap-3 rounded-xl px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer",
                    category === c.name
                      ? "bg-[#0F211B] text-[#FAF9F5] dark:bg-[#9AD18B] dark:text-[#0F211B] font-semibold"
                      : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                  )}
                >
                  <span>{c.name}</span>
                  <span className="font-mono text-[10px] opacity-75 tabular-nums">{c.count}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Cuisine + Sort + Favorites */}
          <div className="grid grid-cols-2 lg:grid-cols-1 gap-2 pt-3 border-t border-border">
            <select
              aria-label="Filter by cuisine"
              value={cuisine}
              onChange={(e) => setCuisine(e.target.value)}
              className="h-9 w-full rounded-xl border border-border bg-card px-3 text-xs text-foreground"
            >
              <option value="All">All Cuisines</option>
              <option value="Indian">Indian</option>
              <option value="International">International</option>
              <option value="Universal">Universal</option>
            </select>
            <select
              aria-label="Sort foods"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="h-9 w-full rounded-xl border border-border bg-card px-3 text-xs text-foreground"
            >
              <option value="name">Sort: Name</option>
              <option value="protein">Sort: Protein</option>
              <option value="calories">Sort: Calories</option>
              <option value="fiber">Sort: Fiber</option>
            </select>
            <Button
              type="button"
              variant={onlyFavorites ? "primary" : "outline"}
              size="sm"
              className="col-span-2 lg:col-span-1 justify-center gap-1.5 rounded-xl"
              onClick={() => setOnlyFavorites((f) => !f)}
            >
              <Heart className={clsx("h-3.5 w-3.5", onlyFavorites && "fill-current")} />
              Favorites Only
            </Button>
          </div>
        </aside>

        {/* Right Marketplace Area */}
        <div className="lg:col-span-9 space-y-4">
          {recentFoodIds.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground pb-2 border-b border-border/70">
              <span className="font-mono text-[10px] uppercase tracking-wider text-foreground">
                Recent:
              </span>
              {recentFoodIds.slice(0, 4).map((id) => {
                const found =
                  BASE_FOOD_RECORDS.find((b) => b.id === id) ||
                  FOOD_REFERENCE_ITEMS.find((f) => f.id === id);
                if (!found) return null;
                return (
                  <Link
                    key={id}
                    href={`/foods/${found.id}`}
                    className="rounded-full bg-secondary px-2.5 py-0.5 text-[11px] font-medium hover:bg-primary hover:text-primary-foreground transition-colors"
                  >
                    {found.name}
                  </Link>
                );
              })}
            </div>
          )}

          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>
              Showing <strong className="text-foreground tabular-nums">{filtered.length}</strong>{" "}
              {viewMode === "base" ? "unique base foods" : "portion variants"}
            </span>
          </div>

          {layoutMode === "grid" ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4">
              {filtered.map((item) => {
                const isFav =
                  favoriteFoodIds.includes(item.linkId) || favoriteFoodIds.includes(item.baseId);
                return (
                  <div
                    key={item.linkId}
                    className="group rounded-2xl border border-border bg-card overflow-hidden flex flex-col justify-between hover:border-primary/45 transition-all"
                  >
                    <div>
                      <div className="relative aspect-[4/3] w-full overflow-hidden bg-secondary">
                        <FoodImage
                          src={item.imageUrl}
                          alt={item.name}
                          className="h-full w-full transition-transform duration-300 group-hover:scale-105"
                        />
                        <button
                          type="button"
                          onClick={() => toggleFavoriteFood(item.linkId)}
                          aria-label={
                            isFav ? `Remove ${item.name} from favorites` : `Favorite ${item.name}`
                          }
                          className="absolute top-2.5 right-2.5 rounded-full bg-card/90 p-1.5 text-foreground shadow-subtle cursor-pointer hover:scale-105 transition-transform"
                        >
                          <Heart
                            className={clsx(
                              "h-3.5 w-3.5",
                              isFav ? "fill-[#D96B27] text-[#D96B27]" : "text-muted-foreground"
                            )}
                          />
                        </button>
                      </div>

                      <div className="p-3.5 space-y-1.5">
                        <div className="flex items-start justify-between gap-2">
                          <Link
                            href={`/foods/${item.linkId}`}
                            className="text-sm font-semibold text-foreground leading-snug hover:text-primary line-clamp-1"
                          >
                            {item.name}
                          </Link>
                        </div>
                        <div className="flex items-baseline justify-between text-xs tabular-nums">
                          <span className="font-mono font-semibold text-[#C85A24] dark:text-[#F49A55]">
                            {item.calories} kcal
                          </span>
                          <span className="text-[11px] text-muted-foreground truncate">
                            {item.serving}
                          </span>
                        </div>
                        <p className="font-mono text-[10px] text-muted-foreground tabular-nums">
                          P {item.protein_g}g · C {item.carbs_g}g · F {item.fat_g}g
                        </p>
                      </div>
                    </div>

                    <div className="px-3.5 pb-3 pt-2 border-t border-border/60 flex items-center justify-between gap-1.5">
                      <button
                        type="button"
                        onClick={() => openQuickDrawer(item)}
                        className="inline-flex items-center gap-1 rounded-full bg-secondary hover:bg-[#0F211B] hover:text-white px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer"
                      >
                        <SlidersHorizontal className="h-3 w-3" /> Scale / Add
                      </button>
                      <Link
                        href={`/foods/${item.linkId}`}
                        aria-label={`View full details for ${item.name}`}
                        className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-muted-foreground hover:text-foreground"
                      >
                        Detail <ArrowUpRight className="h-3 w-3" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="rounded-2xl border border-border bg-card divide-y divide-border/70 overflow-hidden">
              {filtered.map((item) => (
                <div
                  key={item.linkId}
                  className="flex items-center justify-between gap-4 p-3 hover:bg-secondary/40 transition-colors"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <FoodImage src={item.imageUrl} alt={item.name} className="h-12 w-16 rounded-lg shrink-0 aspect-[4/3]" />
                    <div className="min-w-0">
                      <Link href={`/foods/${item.linkId}`} className="text-sm font-semibold text-foreground hover:text-primary truncate block">
                        {item.name}
                      </Link>
                      <span className="text-[11px] text-muted-foreground">
                        {item.category} · {item.cuisine} · {item.serving}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 shrink-0">
                    <div className="hidden sm:block text-right font-mono text-[11px] text-muted-foreground tabular-nums">
                      P {item.protein_g}g · C {item.carbs_g}g · F {item.fat_g}g
                    </div>
                    <strong className="font-mono text-xs text-[#C85A24] dark:text-[#F49A55] tabular-nums w-16 text-right">
                      {item.calories} kcal
                    </strong>
                    <Button size="sm" variant="outline" onClick={() => openQuickDrawer(item)} className="rounded-full h-8 px-3 text-xs gap-1">
                      <Plus className="h-3 w-3" /> Log
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Quick Scale & Add Drawer (Zero-Navigation Portion Adjustment) */}
      <Drawer
        isOpen={drawerItem !== null}
        onClose={() => setDrawerItem(null)}
        title={drawerItem ? drawerItem.name : "Adjust Portion"}
      >
        {drawerItem && (
          <div className="space-y-5">
            <FoodImage
              src={drawerItem.imageUrl}
              alt={drawerItem.name}
              className="aspect-[4/3] w-full rounded-2xl"
            />
            {drawerItem.provenanceNote && (
              <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                {drawerItem.provenanceNote}
              </p>
            )}
            <div className="rounded-2xl bg-[#0F211B] text-[#FAF9F5] p-4 flex items-center justify-between">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#9AD18B]">
                  Scaled Serving ({drawerScale}x)
                </p>
                <p className="font-display text-3xl tabular-nums mt-0.5">
                  {Math.round(drawerItem.calories * drawerScale)} kcal
                </p>
                <p className="text-xs text-white/70">
                  {Math.round(drawerItem.baseGrams * drawerScale)}g · {drawerItem.serving}
                </p>
              </div>
              <div className="text-right font-mono text-xs space-y-1 tabular-nums">
                <div className="text-[#9AD18B]">P {round1(drawerItem.protein_g * drawerScale)}g</div>
                <div className="text-[#F2E6A5]">C {round1(drawerItem.carbs_g * drawerScale)}g</div>
                <div className="text-[#B9AFE7]">F {round1(drawerItem.fat_g * drawerScale)}g</div>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span>Portion Multiplier</span>
                <strong className="font-mono tabular-nums">{drawerScale}x</strong>
              </div>
              <input
                type="range"
                aria-label="Quick portion multiplier"
                min={0.5}
                max={3}
                step={0.25}
                value={drawerScale}
                onChange={(e) => setDrawerScale(Number(e.target.value))}
                className="w-full accent-[#183E32] cursor-pointer"
              />
              <div className="flex gap-1.5">
                {[0.5, 1, 1.5, 2].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setDrawerScale(preset)}
                    className={clsx(
                      "flex-1 rounded-lg py-1.5 text-xs font-mono border cursor-pointer",
                      drawerScale === preset
                        ? "bg-primary text-primary-foreground border-primary"
                        : "bg-card border-border text-muted-foreground"
                    )}
                  >
                    {preset}x
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-2 pt-2">
              <Button
                className="w-full rounded-full gap-1.5"
                onClick={() => handleQuickAdd(drawerItem, drawerScale)}
              >
                <Plus className="h-4 w-4" /> Log {Math.round(drawerItem.calories * drawerScale)} kcal to {selectedDate}
              </Button>
              <Link href={`/foods/${drawerItem.linkId}`}>
                <Button variant="outline" className="w-full rounded-full gap-1.5">
                  Full Nutrition &amp; Unit Converter <ArrowUpRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        )}
      </Drawer>
    </div>
  );
};
