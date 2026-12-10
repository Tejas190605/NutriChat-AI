"use client";

import React, { useMemo, useState } from "react";
import {
  Check,
  Copy,
  Download,
  Plus,
  RotateCcw,
  Save,
  Search,
  Trash2,
} from "lucide-react";
import { BASE_FOOD_RECORDS, BaseFoodRecord } from "@/lib/demo-nutrition-data";
import {
  computeMacroEnergyShare,
  convertHouseholdUnitToGrams,
  HouseholdUnit,
  OIL_FAT_G_PER_TSP,
  OIL_KCAL_PER_TSP,
  round1,
} from "@/lib/nutrition-engine";
import { FoodImage } from "@/components/ui/FoodImage";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { AnimatedCounter } from "@/components/motion/MotionPrimitives";
import { useNutritionState } from "@/contexts/NutritionStateContext";
import { useNotification } from "@/contexts/NotificationContext";

interface LabPlateItem {
  uid: string;
  food: BaseFoodRecord;
  grams: number;
  unit: HouseholdUnit;
  unitQty: number;
}

const PRESETS: Array<{
  id: string;
  label: string;
  desc: string;
  oilTsp: number;
  items: Array<{ baseId: string; grams: number }>;
}> = [
    {
      id: "preset-1-vs-2-roti",
      label: "Dal + 2 Chapatis",
      desc: "Compare 1 vs 2 chapatis by sliding chapati weight",
      oilTsp: 1,
      items: [
        { baseId: "BASE-13", grams: 200 },
        { baseId: "BASE-12", grams: 80 },
        { baseId: "BASE-24", grams: 120 },
      ],
    },
    {
      id: "preset-paneer-plate",
      label: "Paneer + Rice Plate",
      desc: "High-protein vegetarian Indian plate",
      oilTsp: 1.5,
      items: [
        { baseId: "BASE-06", grams: 120 },
        { baseId: "BASE-10", grams: 160 },
        { baseId: "BASE-12", grams: 40 },
      ],
    },
    {
      id: "preset-breakfast-oats",
      label: "Oats, Berries & 2 Eggs",
      desc: "Balanced protein & fiber morning bowl",
      oilTsp: 0,
      items: [
        { baseId: "BASE-01", grams: 50 },
        { baseId: "BASE-19", grams: 80 },
        { baseId: "BASE-02", grams: 100 },
      ],
    },
    {
      id: "preset-salmon-quinoa",
      label: "Salmon & Quinoa Bowl",
      desc: "Omega-3 protein & whole-grain base",
      oilTsp: 0.5,
      items: [
        { baseId: "BASE-05", grams: 150 },
        { baseId: "BASE-09", grams: 185 },
        { baseId: "BASE-23", grams: 150 },
      ],
    },
  ];

function makeInitialPlate(): LabPlateItem[] {
  const dal = BASE_FOOD_RECORDS.find((b) => b.id === "BASE-13")!;
  const roti = BASE_FOOD_RECORDS.find((b) => b.id === "BASE-12")!;
  const sabzi = BASE_FOOD_RECORDS.find((b) => b.id === "BASE-24")!;
  return [
    { uid: "lab-1", food: dal, grams: dal.baseGrams, unit: "g", unitQty: dal.baseGrams },
    { uid: "lab-2", food: roti, grams: roti.baseGrams * 2, unit: "piece", unitQty: 2 },
    { uid: "lab-3", food: sabzi, grams: sabzi.baseGrams, unit: "g", unitQty: sabzi.baseGrams },
  ];
}

export const PortionLab: React.FC = () => {
  const { selectedDate, addMeal } = useNutritionState();
  const { addToast } = useNotification();

  const [plate, setPlate] = useState<LabPlateItem[]>(makeInitialPlate);
  const [cookingOilTsp, setCookingOilTsp] = useState<number>(1);
  const [query, setQuery] = useState("");
  const [mealName, setMealName] = useState("Custom Portion Lab Meal");
  const [mealSlot, setMealSlot] = useState<"breakfast" | "lunch" | "dinner" | "snack">("lunch");
  const [copied, setCopied] = useState(false);

  const filteredFoods = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BASE_FOOD_RECORDS.filter(
      (f) => !q || f.name.toLowerCase().includes(q) || f.category.toLowerCase().includes(q)
    ).slice(0, 12);
  }, [query]);

  const itemBreakdowns = useMemo(() => {
    return plate.map((entry) => {
      const ratio = entry.food.baseGrams > 0 ? entry.grams / entry.food.baseGrams : 1;
      return {
        ...entry,
        calories: Math.round(entry.food.calories * ratio),
        protein: round1(entry.food.protein_g * ratio),
        carbs: round1(entry.food.carbs_g * ratio),
        fat: round1(entry.food.fat_g * ratio),
        fiber: round1(entry.food.fiber_g * ratio),
      };
    });
  }, [plate]);

  const totals = useMemo(() => {
    const sum = itemBreakdowns.reduce(
      (acc, it) => ({
        grams: acc.grams + it.grams,
        calories: acc.calories + it.calories,
        protein: acc.protein + it.protein,
        carbs: acc.carbs + it.carbs,
        fat: acc.fat + it.fat,
        fiber: acc.fiber + it.fiber,
      }),
      { grams: 0, calories: 0, protein: 0, carbs: 0, fat: 0, fiber: 0 }
    );
    return {
      grams: Math.round(sum.grams),
      calories: Math.round(sum.calories + cookingOilTsp * OIL_KCAL_PER_TSP),
      protein: round1(sum.protein),
      carbs: round1(sum.carbs),
      fat: round1(sum.fat + cookingOilTsp * OIL_FAT_G_PER_TSP),
      fiber: round1(sum.fiber),
    };
  }, [itemBreakdowns, cookingOilTsp]);

  const share = useMemo(
    () => computeMacroEnergyShare(totals.protein, totals.carbs, totals.fat),
    [totals]
  );

  const addFoodToPlate = (food: BaseFoodRecord) => {
    setPlate((prev) => [
      ...prev,
      {
        uid: `lab-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
        food,
        grams: food.baseGrams,
        unit: "g",
        unitQty: food.baseGrams,
      },
    ]);
  };

  const updatePlateGrams = (uid: string, grams: number) => {
    const safeG = Math.max(0, Math.min(1500, grams));
    setPlate((prev) =>
      prev.map((item) =>
        item.uid === uid ? { ...item, grams: safeG, unit: "g", unitQty: safeG } : item
      )
    );
  };

  const updatePlateUnit = (uid: string, unit: HouseholdUnit, qty: number) => {
    setPlate((prev) =>
      prev.map((item) => {
        if (item.uid !== uid) return item;
        const converted = convertHouseholdUnitToGrams(unit, qty, item.food.unitWeights || {});
        if (converted === null) {
          return { ...item, unit, unitQty: qty };
        }
        return { ...item, unit, unitQty: qty, grams: converted };
      })
    );
  };

  const loadPreset = (preset: (typeof PRESETS)[number]) => {
    const built: LabPlateItem[] = [];
    preset.items.forEach((pi, i) => {
      const food = BASE_FOOD_RECORDS.find((b) => b.id === pi.baseId);
      if (food) {
        built.push({
          uid: `preset-${preset.id}-${i}-${Date.now()}`,
          food,
          grams: pi.grams,
          unit: "g",
          unitQty: pi.grams,
        });
      }
    });
    setPlate(built);
    setCookingOilTsp(preset.oilTsp);
    setMealName(preset.label);
  };

  const handleSaveToDiary = async () => {
    if (plate.length === 0) return;
    await addMeal({
      dayKey: selectedDate,
      meal_name: mealName.trim() || "Portion Lab Meal",
      meal_type: mealSlot,
      timestamp: new Date().toISOString(),
      calories: totals.calories,
      protein: totals.protein,
      carbs: totals.carbs,
      fat: totals.fat,
      fiber: totals.fiber,
      source: "meal_lab",
      provenance: "user_entered",
      imageUrl: plate[0]?.food.imageUrl,
    });
    addToast({
      type: "success",
      title: "Portion Lab meal logged",
      description: `Saved ${totals.calories} kcal to ${selectedDate}.`,
    });
  };

  const handleCopySummary = async () => {
    const lines = [
      `${mealName} — ${totals.calories} kcal (${totals.grams}g + ${cookingOilTsp} tsp oil)`,
      `Protein: ${totals.protein}g | Carbs: ${totals.carbs}g | Fat: ${totals.fat}g | Fiber: ${totals.fiber}g`,
      ...itemBreakdowns.map(
        (i) => `- ${i.food.name}: ${i.grams}g (${i.calories} kcal, ${i.protein}g P)`
      ),
    ].join("\n");
    try {
      await navigator.clipboard.writeText(lines);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      addToast({ type: "info", title: "Summary ready", description: lines });
    }
  };

  const handleExportJson = () => {
    const blob = new Blob(
      [
        JSON.stringify(
          {
            mealName,
            totalCalories: totals.calories,
            macros: totals,
            cookingOilTsp,
            items: itemBreakdowns.map((i) => ({
              name: i.food.name,
              grams: i.grams,
              calories: i.calories,
              protein_g: i.protein,
              carbs_g: i.carbs,
              fat_g: i.fat,
              fiber_g: i.fiber,
              source: i.food.referenceSource,
            })),
          },
          null,
          2
        ),
      ],
      { type: "application/json" }
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "nutrichat-portion-lab.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Presets Strip */}
      <div className="editorial-card p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Quick Meal Comparisons
          </span>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setPlate(makeInitialPlate());
              setCookingOilTsp(1);
              setMealName("Custom Portion Lab Meal");
            }}
            className="gap-1.5"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset Plate
          </Button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => loadPreset(p)}
              className="rounded-xl border border-border bg-secondary/55 hover:bg-sage-soft/50 p-3 text-left transition-colors cursor-pointer"
            >
              <p className="text-xs font-semibold text-foreground">{p.label}</p>
              <p className="text-[11px] text-muted-foreground mt-0.5">{p.desc}</p>
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Searchable Ingredient Picker */}
        <div className="lg:col-span-4 editorial-card p-4 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search ingredients (roti, rice, paneer...)"
              aria-label="Search Portion Lab ingredients"
              className="h-10 w-full rounded-xl border border-input bg-card pl-9 pr-3 text-xs text-foreground focus:border-ring focus:outline-none"
            />
          </div>

          <div className="space-y-2 max-h-[520px] overflow-y-auto pr-1">
            {filteredFoods.map((food) => (
              <div
                key={food.id}
                className="flex items-center gap-3 rounded-xl border border-border/80 bg-background/60 p-2 hover:bg-secondary/70 transition-colors"
              >
                <FoodImage src={food.imageUrl} alt={food.name} className="h-11 w-11 rounded-lg shrink-0" sizes="48px" />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-foreground truncate">{food.name}</p>
                  <p className="text-[11px] text-muted-foreground tabular-nums">
                    {food.calories} kcal · {food.serving}
                  </p>
                </div>
                <Button
                  type="button"
                  size="sm"
                  variant="secondary"
                  onClick={() => addFoodToPlate(food)}
                  aria-label={`Add ${food.name} to plate`}
                  className="px-2.5 h-8"
                >
                  <Plus className="h-3.5 w-3.5" />
                </Button>
              </div>
            ))}
          </div>
        </div>

        {/* Center/Right: Interactive Schematic Visual Plate & Breakdown */}
        <div className="lg:col-span-8 space-y-5">
          {/* Interactive Schematic Ceramic Plate Canvas */}
          <div className="rounded-3xl bg-[#0F211B] text-[#FAF9F5] border border-[#1E3B30] p-6 space-y-5 shadow-elevated">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9AD18B]">
                  Schematic Plate Composition
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-normal text-white mt-0.5">
                  <AnimatedCounter value={totals.calories} suffix=" kcal" />{" "}
                  <span className="text-sm font-mono text-white/60">
                    ({totals.grams}g + {cookingOilTsp} tsp oil)
                  </span>
                </h2>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button variant="outline" size="sm" onClick={handleCopySummary} className="gap-1.5 rounded-full !bg-white/10 !border-white/25 !text-white hover:!bg-white/20">
                  {copied ? <Check className="h-3.5 w-3.5 text-[#9AD18B]" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied ? "Copied" : "Copy"}
                </Button>
                <Button variant="outline" size="sm" onClick={handleExportJson} className="gap-1.5 rounded-full !bg-white/10 !border-white/25 !text-white hover:!bg-white/20">
                  <Download className="h-3.5 w-3.5" /> Export
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              {/* Interactive Ceramic Plate Schematic */}
              <div className="md:col-span-5 flex flex-col items-center">
                <svg
                  viewBox="0 0 220 220"
                  className="w-52 h-52"
                  role="img"
                  aria-label="Schematic visual plate proportional to caloric contribution"
                >
                  <circle cx="110" cy="110" r="102" fill="#162C24" stroke="rgba(250,249,245,0.22)" strokeWidth="1.5" />
                  <circle cx="110" cy="110" r="88" fill="none" stroke="rgba(154,209,139,0.22)" strokeDasharray="3 5" strokeWidth="1" />
                  {itemBreakdowns.slice(0, 6).map((item, idx) => {
                    const count = Math.min(6, Math.max(1, itemBreakdowns.length));
                    const angle = (idx / count) * Math.PI * 2 - Math.PI / 2;
                    const dist = count === 1 ? 0 : 48;
                    const cx = 110 + Math.cos(angle) * dist;
                    const cy = 110 + Math.sin(angle) * dist;
                    const pct = totals.calories > 0 ? item.calories / totals.calories : 0.2;
                    const r = Math.max(16, Math.min(40, 14 + pct * 44));
                    const palette = ["#F49A55", "#9AD18B", "#F2E6A5", "#B9AFE7", "#7BC4D4", "#E68A6B"];
                    const color = palette[idx % palette.length];
                    return (
                      <g key={item.uid}>
                        <circle
                          cx={cx}
                          cy={cy}
                          r={r}
                          fill={color}
                          fillOpacity="0.22"
                          stroke={color}
                          strokeWidth="2"
                        />
                        <text
                          x={cx}
                          y={cy - 1}
                          textAnchor="middle"
                          fill="#FAF9F5"
                          fontSize="10"
                          fontWeight="700"
                        >
                          {item.calories}
                        </text>
                        <text
                          x={cx}
                          y={cy + 9}
                          textAnchor="middle"
                          fill="rgba(250,249,245,0.75)"
                          fontSize="7.5"
                        >
                          {item.food.name.split(" ")[0].slice(0, 9)}
                        </text>
                      </g>
                    );
                  })}
                  {cookingOilTsp > 0 && (
                    <circle cx="182" cy="182" r={8 + cookingOilTsp * 2.5} fill="#F49A55" fillOpacity="0.32" stroke="#F49A55" strokeWidth="1.5" />
                  )}
                </svg>
                <p className="text-[10px] text-white/55 text-center max-w-[220px] mt-1">
                  Schematic proportion illustration — bowls scale by estimated kcal share, not exact physical volume.
                </p>
              </div>

              {/* Right Live Totals & Macro Ratio */}
              <div className="md:col-span-7 space-y-4">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center font-mono">
                  <div className="rounded-xl bg-black/25 p-3">
                    <p className="text-[10px] text-[#9AD18B]">PROTEIN</p>
                    <p className="text-lg font-semibold text-white mt-0.5">
                      <AnimatedCounter value={totals.protein} decimals={1} suffix="g" />
                    </p>
                  </div>
                  <div className="rounded-xl bg-black/25 p-3">
                    <p className="text-[10px] text-[#F2E6A5]">CARBS</p>
                    <p className="text-lg font-semibold text-white mt-0.5">
                      <AnimatedCounter value={totals.carbs} decimals={1} suffix="g" />
                    </p>
                  </div>
                  <div className="rounded-xl bg-black/25 p-3">
                    <p className="text-[10px] text-[#B9AFE7]">FAT</p>
                    <p className="text-lg font-semibold text-white mt-0.5">
                      <AnimatedCounter value={totals.fat} decimals={1} suffix="g" />
                    </p>
                  </div>
                  <div className="rounded-xl bg-black/25 p-3">
                    <p className="text-[10px] text-[#7BC4D4]">FIBER</p>
                    <p className="text-lg font-semibold text-white mt-0.5">
                      <AnimatedCounter value={totals.fiber} decimals={1} suffix="g" />
                    </p>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between font-mono text-[11px] text-white/70 tabular-nums">
                    <span>Macro energy distribution</span>
                    <span>
                      P {share.proteinPct}% · C {share.carbsPct}% · F {share.fatPct}%
                    </span>
                  </div>
                  <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-white/10">
                    <div style={{ width: `${share.proteinPct}%`, backgroundColor: "#9AD18B" }} />
                    <div style={{ width: `${share.carbsPct}%`, backgroundColor: "#F2E6A5" }} />
                    <div style={{ width: `${share.fatPct}%`, backgroundColor: "#B9AFE7" }} />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Ingredient Portion Controls */}
          <div className="editorial-card p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-border">
              <h3 className="font-display text-lg font-semibold text-foreground">
                Ingredients on Your Plate
              </h3>
              <div className="flex items-center gap-3 text-xs">
                <span className="text-muted-foreground">Cooking oil / ghee:</span>
                <input
                  type="range"
                  min={0}
                  max={4}
                  step={0.5}
                  value={cookingOilTsp}
                  onChange={(e) => setCookingOilTsp(Number(e.target.value))}
                  aria-label="Assumed cooking oil teaspoons"
                  className="w-28 accent-tangerine cursor-pointer"
                />
                <span className="font-semibold tabular-nums">{cookingOilTsp} tsp</span>
              </div>
            </div>

            {itemBreakdowns.length === 0 ? (
              <p className="py-8 text-center text-xs text-muted-foreground">
                Your plate is empty. Add ingredients from the left catalog or choose a preset above.
              </p>
            ) : (
              <div className="space-y-3">
                {itemBreakdowns.map((item) => {
                  const pctOfMeal =
                    totals.calories > 0 ? Math.round((item.calories / totals.calories) * 100) : 0;
                  return (
                    <div
                      key={item.uid}
                      className="rounded-2xl border border-border bg-background/70 p-3.5 space-y-3"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3 min-w-0">
                          <FoodImage
                            src={item.food.imageUrl}
                            alt={item.food.name}
                            className="h-11 w-11 rounded-xl shrink-0"
                            sizes="48px"
                          />
                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-foreground truncate">
                              {item.food.name}
                            </p>
                            <p className="text-[11px] text-muted-foreground tabular-nums">
                              {item.calories} kcal ({pctOfMeal}% of meal) · P {item.protein}g · C{" "}
                              {item.carbs}g · F {item.fat}g
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => setPlate((p) => p.filter((x) => x.uid !== item.uid))}
                          aria-label={`Remove ${item.food.name}`}
                          className="rounded-lg p-1.5 text-muted-foreground hover:bg-destructive/10 hover:text-destructive cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center text-xs">
                        <div className="sm:col-span-6 space-y-1">
                          <div className="flex justify-between text-[11px] text-muted-foreground">
                            <span>Weight slider</span>
                            <span className="font-semibold text-foreground tabular-nums">
                              {item.grams} g
                            </span>
                          </div>
                          <input
                            type="range"
                            min={10}
                            max={Math.max(400, item.food.baseGrams * 3)}
                            step={5}
                            value={item.grams}
                            aria-label={`Grams for ${item.food.name}`}
                            onChange={(e) => updatePlateGrams(item.uid, Number(e.target.value))}
                            className="w-full accent-forest dark:accent-sage cursor-pointer"
                          />
                        </div>

                        <div className="sm:col-span-3">
                          <input
                            type="number"
                            min={0}
                            max={1500}
                            value={item.unitQty}
                            aria-label={`Quantity for ${item.food.name}`}
                            onChange={(e) =>
                              updatePlateUnit(item.uid, item.unit, Number(e.target.value) || 0)
                            }
                            className="h-9 w-full rounded-xl border border-input bg-card px-2.5 text-xs tabular-nums"
                          />
                        </div>

                        <div className="sm:col-span-3">
                          <select
                            aria-label={`Unit for ${item.food.name}`}
                            value={item.unit}
                            onChange={(e) =>
                              updatePlateUnit(
                                item.uid,
                                e.target.value as HouseholdUnit,
                                e.target.value === "g" ? item.grams : 1
                              )
                            }
                            className="h-9 w-full rounded-xl border border-input bg-card px-2.5 text-xs"
                          >
                            {item.food.supportedUnits.map((u) => (
                              <option key={u} value={u}>
                                {u}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Save to Diary Bar */}
            <div className="pt-3 border-t border-border grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
              <div className="sm:col-span-5">
                <Input
                  label="Save Meal As"
                  value={mealName}
                  onChange={(e) => setMealName(e.target.value)}
                />
              </div>
              <div className="sm:col-span-4">
                <Select
                  label="Slot"
                  value={mealSlot}
                  onChange={(e) => setMealSlot(e.target.value as typeof mealSlot)}
                  options={[
                    { label: "Breakfast", value: "breakfast" },
                    { label: "Lunch", value: "lunch" },
                    { label: "Snack", value: "snack" },
                    { label: "Dinner", value: "dinner" },
                  ]}
                />
              </div>
              <div className="sm:col-span-3">
                <Button onClick={handleSaveToDiary} className="w-full gap-1.5">
                  <Save className="h-4 w-4" /> Save Meal
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
