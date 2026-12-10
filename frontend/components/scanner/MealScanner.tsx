"use client";

import React, { useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Camera,
  CheckCircle2,
  FileText,
  ImagePlus,
  Info,
  Plus,
  RotateCcw,
  Sparkles,
  Trash2,
  Upload,
} from "lucide-react";
import { BASE_FOOD_RECORDS, SAMPLE_SCAN_MEALS, SampleScanMeal } from "@/lib/demo-nutrition-data";
import {
  calculateDishMacros,
  computeMacroEnergyShare,
  DetectedDishItem,
  formatUnavailable,
  provenanceLabel,
  round1,
  sumDishes,
} from "@/lib/nutrition-engine";
import { DetectionOverlay } from "@/components/scanner/DetectionOverlay";
import { AnimatedCounter } from "@/components/motion/MotionPrimitives";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { DemoDisclosure } from "@/components/ui/DemoDisclosure";
import { useAuth } from "@/contexts/AuthContext";
import { useNutritionState } from "@/contexts/NutritionStateContext";
import { useNotification } from "@/contexts/NotificationContext";
import { visionService } from "@/services/vision.service";
import apiClient from "@/lib/api/axios";
import { clsx } from "clsx";

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_BYTES = 10 * 1024 * 1024;

export const MealScanner: React.FC = () => {
  const router = useRouter();
  const { isAuthenticated } = useAuth();
  const { addMeal, deleteMeal, restoreMeal, selectedDate } = useNutritionState();
  const { addToast } = useNotification();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [mode, setMode] = useState<"sample" | "upload" | "text">("sample");
  const [selectedSample, setSelectedSample] = useState<SampleScanMeal>(SAMPLE_SCAN_MEALS[0]);
  const [previewUrl, setPreviewUrl] = useState<string>(SAMPLE_SCAN_MEALS[0].imageUrl);
  const [hasRegions, setHasRegions] = useState<boolean>(true);
  const [analysisLabel, setAnalysisLabel] = useState<string>("Sample Pre-Annotated Analysis");
  const [scanning, setScanning] = useState<boolean>(false);
  const [statusMessage, setStatusMessage] = useState<string>(
    "Inspecting pre-annotated Balanced Indian Home Thali sample."
  );

  const [items, setItems] = useState<DetectedDishItem[]>(() =>
    SAMPLE_SCAN_MEALS[0].items.map((it) => ({ ...it }))
  );
  const [selectedItemId, setSelectedItemId] = useState<string | null>(
    SAMPLE_SCAN_MEALS[0].items[0]?.id || null
  );

  // Manual text & missed ingredient add
  const [manualQuery, setManualQuery] = useState("");
  const [ingredientSearch, setIngredientSearch] = useState("");
  const [mealTitle, setMealTitle] = useState(SAMPLE_SCAN_MEALS[0].title);
  const [mealType, setMealType] = useState<"breakfast" | "lunch" | "dinner" | "snack">(
    SAMPLE_SCAN_MEALS[0].mealType
  );
  const [logDate, setLogDate] = useState(selectedDate);
  const [notes, setNotes] = useState("");
  const [lastLoggedId, setLastLoggedId] = useState<string | null>(null);

  const totals = useMemo(() => sumDishes(items), [items]);
  const energyShare = useMemo(
    () => computeMacroEnergyShare(totals.protein_g, totals.carbs_g, totals.fat_g),
    [totals]
  );

  const loadSample = (sample: SampleScanMeal) => {
    setMode("sample");
    setSelectedSample(sample);
    setPreviewUrl(sample.imageUrl);
    setHasRegions(sample.hasAnnotatedRegions);
    setAnalysisLabel("Sample Pre-Annotated Analysis");
    setMealTitle(sample.title);
    setMealType(sample.mealType);
    setScanning(true);
    setStatusMessage(`Loading sample plate: ${sample.title}`);
    setTimeout(() => {
      const cloned = sample.items.map((it) => ({ ...it }));
      setItems(cloned);
      setSelectedItemId(cloned[0]?.id || null);
      setScanning(false);
      setStatusMessage(`Ready — ${cloned.length} pre-annotated dishes loaded.`);
    }, 550);
  };

  const handleFileUpload = async (file: File) => {
    if (!ALLOWED_TYPES.includes(file.type)) {
      addToast({
        type: "error",
        title: "Unsupported image format",
        description: "Please upload a JPEG, PNG, or WebP meal photograph.",
      });
      return;
    }
    if (file.size > MAX_BYTES) {
      addToast({
        type: "error",
        title: "File exceeds 10 MB limit",
        description: "Choose a smaller photo for upload.",
      });
      return;
    }

    const objectUrl = URL.createObjectURL(file);
    setMode("upload");
    setPreviewUrl(objectUrl);
    setHasRegions(false);
    setScanning(true);
    setStatusMessage("Validating and analyzing uploaded meal photo...");

    if (!isAuthenticated) {
      setTimeout(() => {
        setScanning(false);
        setAnalysisLabel("Uploaded Photo · Manual Review Mode");
        setMealTitle(file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ") || "Uploaded Meal");
        setItems([]);
        setSelectedItemId(null);
        setStatusMessage(
          "Live AI Vision backend requires sign-in. Add dishes from the ingredient catalog below to compute meal totals honestly."
        );
      }, 650);
      return;
    }

    try {
      const uploaded = await visionService.uploadImage(file);
      const analysisRes = await apiClient.post("/ai/analyze-meal", {
        image_id: uploaded.image_id,
      });
      const data = analysisRes.data;
      const detected: DetectedDishItem[] = (Array.isArray(data.foods) ? data.foods : []).map(
        (f: { label?: string; portion?: string; weight_grams?: number; calories?: number }, idx: number) => ({
          id: `live-${Date.now()}-${idx}`,
          name: f.label || "Detected Dish",
          quantity: 1,
          unit: f.portion || "serving",
          estimatedWeightG: Number(f.weight_grams) || 180,
          baseWeightG: Number(f.weight_grams) || 180,
          baseCalories: Number(f.calories) || 250,
          baseProteinG: round1((Number(data.total_protein) || 12) / Math.max(data.foods.length, 1)),
          baseCarbsG: round1((Number(data.total_carbs) || 30) / Math.max(data.foods.length, 1)),
          baseFatG: round1((Number(data.total_fat) || 8) / Math.max(data.foods.length, 1)),
          baseFiberG: data.fiber_g !== undefined ? round1(Number(data.fiber_g) / Math.max(data.foods.length, 1)) : null,
          addedOilTsp: 0,
          source: "ai_estimate",
          referenceSource: "Backend Gemini Vision Pipeline",
          assumptions: data.reasoning || "Estimated from uploaded photo via Gemini Vision.",
          uncertaintyNote: "Photo estimates cannot measure hidden oils or exact weights.",
          subjectiveConfidenceLabel: "Moderate visual clarity",
        })
      );
      setItems(detected);
      setSelectedItemId(detected[0]?.id || null);
      setAnalysisLabel("AI Photo Estimate (Review Recommended)");
      setMealTitle(detected.map((d) => d.name).join(" + ") || "Analyzed Meal");
      setStatusMessage("Live analysis ready — review portions and cooking oil before saving.");
    } catch {
      setAnalysisLabel("Backend Vision Unavailable — Manual Review");
      setItems([]);
      setStatusMessage(
        "Backend AI analysis was unavailable or timed out. Add foods manually below so your totals stay accurate."
      );
      addToast({
        type: "warning",
        title: "Vision provider unavailable",
        description: "You can add ingredients manually or switch to a pre-annotated sample.",
      });
    } finally {
      setScanning(false);
    }
  };

  const handleManualTextParse = (e: React.FormEvent) => {
    e.preventDefault();
    const q = manualQuery.trim().toLowerCase();
    if (!q) return;
    setMode("text");
    setHasRegions(false);
    setAnalysisLabel("Text Match · Reference Foods");

    const matches = BASE_FOOD_RECORDS.filter((b) =>
      q.split(/[,+&]|\band\b/).some((tok) => {
        const clean = tok.trim();
        return clean.length >= 3 && b.name.toLowerCase().includes(clean);
      })
    );

    const chosen = matches.length > 0 ? matches.slice(0, 5) : [BASE_FOOD_RECORDS[12], BASE_FOOD_RECORDS[11]];
    const mapped: DetectedDishItem[] = chosen.map((b, i) => ({
      id: `txt-${Date.now()}-${i}`,
      name: b.name,
      quantity: 1,
      unit: b.serving,
      estimatedWeightG: b.baseGrams,
      baseWeightG: b.baseGrams,
      baseCalories: b.calories,
      baseProteinG: b.protein_g,
      baseCarbsG: b.carbs_g,
      baseFatG: b.fat_g,
      baseFiberG: b.fiber_g,
      addedOilTsp: 0,
      source: "database",
      referenceSource: b.referenceSource,
      assumptions: `Matched reference serving (${b.serving}).`,
      uncertaintyNote: "Adjust gram weight or oil teaspoons to match your plate.",
    }));
    setItems(mapped);
    setSelectedItemId(mapped[0]?.id || null);
    setMealTitle(manualQuery.trim());
    setPreviewUrl(chosen[0].imageUrl);
    setStatusMessage(`Matched ${mapped.length} reference foods from description.`);
  };

  const updateItem = (id: string, patch: Partial<DetectedDishItem>) => {
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, ...patch } : it)));
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((it) => it.id !== id));
    if (selectedItemId === id) setSelectedItemId(null);
  };

  const addIngredient = (food: (typeof BASE_FOOD_RECORDS)[number]) => {
    const newItem: DetectedDishItem = {
      id: `add-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
      name: food.name,
      quantity: 1,
      unit: food.serving,
      estimatedWeightG: food.baseGrams,
      baseWeightG: food.baseGrams,
      baseCalories: food.calories,
      baseProteinG: food.protein_g,
      baseCarbsG: food.carbs_g,
      baseFatG: food.fat_g,
      baseFiberG: food.fiber_g,
      addedOilTsp: 0,
      source: "database",
      referenceSource: food.referenceSource,
      assumptions: `Reference serving: ${food.serving}.`,
      uncertaintyNote: "User-added ingredient; adjust grams to match actual serving.",
    };
    setItems((prev) => [...prev, newItem]);
    setSelectedItemId(newItem.id);
    setIngredientSearch("");
  };

  const ingredientSuggestions = useMemo(() => {
    const q = ingredientSearch.trim().toLowerCase();
    if (!q) return BASE_FOOD_RECORDS.slice(0, 6);
    return BASE_FOOD_RECORDS.filter(
      (f) => f.name.toLowerCase().includes(q) || f.category.toLowerCase().includes(q)
    ).slice(0, 8);
  }, [ingredientSearch]);

  const handleConfirmSave = async () => {
    if (items.length === 0) {
      addToast({
        type: "warning",
        title: "Add at least one dish",
        description: "Include at least one food item before saving to your diary.",
      });
      return;
    }
    const saved = await addMeal({
      dayKey: logDate,
      meal_name: mealTitle.trim() || items.map((i) => i.name).join(" + "),
      meal_type: mealType,
      timestamp: new Date().toISOString(),
      calories: totals.calories,
      protein: totals.protein_g,
      carbs: totals.carbs_g,
      fat: totals.fat_g,
      fiber: totals.fiber_g,
      source: "vision",
      provenance: mode === "sample" ? "demo_fixture" : "ai_estimate",
      imageUrl: mode === "sample" ? selectedSample.imageUrl : undefined,
      notes: notes.trim() || undefined,
    });
    setLastLoggedId(saved.id);
    addToast({
      type: "success",
      title: "Meal saved to diary",
      description: `${saved.meal_name} (${saved.calories} kcal) added to ${logDate}.`,
    });
  };

  const handleUndoSave = () => {
    if (!lastLoggedId) return;
    const removed = deleteMeal(lastLoggedId);
    if (removed) {
      setLastLoggedId(null);
      addToast({
        type: "info",
        title: "Log undone",
        description: `Removed ${removed.meal_name} from ${removed.dayKey}.`,
      });
    } else {
      // ignore if already removed
      void restoreMeal;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <DemoDisclosure variant="sample-analysis" text={analysisLabel} />
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-foreground">
            Interactive AI Meal Scanner
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl">
            Inspect pre-annotated dishes, upload a meal photo, or describe your plate. Review
            assumptions, adjust portion grams and cooking oil, and save only when verified.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            capture="environment"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) void handleFileUpload(f);
            }}
          />
          <Button
            variant="outline"
            size="sm"
            onClick={() => fileInputRef.current?.click()}
            className="gap-1.5"
          >
            <Upload className="h-4 w-4" /> Upload / Camera
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => loadSample(selectedSample)}
            className="gap-1.5"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset Plate
          </Button>
        </div>
      </div>

      {/* Step 1: Preloaded Annotated Samples + Upload Dropzone + Text */}
      <div className="editorial-card p-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Step 1 · Choose a Pre-Annotated Sample Meal or Upload Your Own
          </span>
          <span className="text-[11px] text-muted-foreground" aria-live="polite">
            {statusMessage}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {SAMPLE_SCAN_MEALS.map((sample) => {
            const active = mode === "sample" && selectedSample.id === sample.id;
            return (
              <button
                key={sample.id}
                type="button"
                onClick={() => loadSample(sample)}
                className={clsx(
                  "rounded-xl border p-2.5 text-left transition-all cursor-pointer",
                  active
                    ? "border-primary bg-sage-soft/50 dark:bg-forest-700 ring-1 ring-primary"
                    : "border-border bg-card hover:bg-secondary/60"
                )}
              >
                <p className="text-xs font-semibold text-foreground line-clamp-1">{sample.title}</p>
                <p className="text-[11px] text-muted-foreground">{sample.cuisine} · {sample.items.length} dishes</p>
              </button>
            );
          })}
        </div>

        {/* Drag/drop + Quick Text bar */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
          <div
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              const f = e.dataTransfer.files?.[0];
              if (f) void handleFileUpload(f);
            }}
            onClick={() => fileInputRef.current?.click()}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") fileInputRef.current?.click();
            }}
            className="flex items-center gap-3 rounded-xl border border-dashed border-border bg-secondary/40 px-4 py-3 text-xs text-muted-foreground hover:border-primary cursor-pointer transition-colors"
          >
            <ImagePlus className="h-5 w-5 text-primary shrink-0" />
            <span>
              <strong className="text-foreground">Drop a meal photo</strong> or tap to choose / open
              mobile camera (JPG, PNG, WebP)
            </span>
          </div>

          <form onSubmit={handleManualTextParse} className="flex gap-2">
            <Input
              placeholder="Or describe: e.g., dal, roti, paneer"
              value={manualQuery}
              onChange={(e) => setManualQuery(e.target.value)}
              aria-label="Describe meal items by text"
            />
            <Button type="submit" variant="secondary" size="md" className="shrink-0 gap-1.5 px-4">
              <FileText className="h-4 w-4" /> Match
            </Button>
          </form>
        </div>
      </div>

      {/* Main Split Workspace: Visual Overlay + Editable Dish List */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Image & Detection Overlay + Live Macro Totals */}
        <div className="lg:col-span-6 space-y-5">
          <div className="editorial-card p-3 sm:p-4 space-y-3">
            <div className="flex items-center justify-between text-xs px-1">
              <span className="font-semibold text-foreground flex items-center gap-1.5">
                <Camera className="h-4 w-4 text-primary" />
                {mode === "sample" ? selectedSample.title : mealTitle}
              </span>
              <Badge variant={mode === "sample" ? "warning" : "info"}>
                {mode === "sample" ? "Sample Fixture" : "Review Mode"}
              </Badge>
            </div>

            <DetectionOverlay
              imageUrl={previewUrl}
              alt={mealTitle}
              items={items}
              hasAnnotatedRegions={hasRegions}
              scanning={scanning}
              selectedId={selectedItemId}
              onSelect={(id) => setSelectedItemId(id)}
            />
          </div>

          {/* Step 4: Live Meal Nutrition Totals */}
          <div className="editorial-card p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-semibold text-foreground">
                Estimated Meal Totals
              </h2>
              <span className="text-xs text-muted-foreground">Updates as you edit dishes</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 text-center">
              <div className="rounded-xl bg-secondary/75 p-3">
                <p className="text-[11px] text-muted-foreground">Calories</p>
                <p className="font-display text-2xl font-semibold text-tangerine dark:text-tangerine-soft">
                  <AnimatedCounter value={totals.calories} />
                </p>
              </div>
              <div className="rounded-xl bg-secondary/75 p-3">
                <p className="text-[11px] text-muted-foreground">Protein</p>
                <p className="font-display text-xl font-semibold text-foreground">
                  <AnimatedCounter value={totals.protein_g} decimals={1} suffix="g" />
                </p>
              </div>
              <div className="rounded-xl bg-secondary/75 p-3">
                <p className="text-[11px] text-muted-foreground">Carbs</p>
                <p className="font-display text-xl font-semibold text-foreground">
                  <AnimatedCounter value={totals.carbs_g} decimals={1} suffix="g" />
                </p>
              </div>
              <div className="rounded-xl bg-secondary/75 p-3">
                <p className="text-[11px] text-muted-foreground">Fat</p>
                <p className="font-display text-xl font-semibold text-foreground">
                  <AnimatedCounter value={totals.fat_g} decimals={1} suffix="g" />
                </p>
              </div>
              <div className="rounded-xl bg-secondary/75 p-3 col-span-2 sm:col-span-1">
                <p className="text-[11px] text-muted-foreground">Fiber</p>
                <p className="font-display text-xl font-semibold text-foreground tabular-nums">
                  {totals.fiber_g !== null ? `${totals.fiber_g}g` : "—"}
                </p>
              </div>
            </div>

            {/* Energy Share Split Bar */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-[11px] text-muted-foreground tabular-nums">
                <span>Macro energy share</span>
                <span>
                  P {energyShare.proteinPct}% · C {energyShare.carbsPct}% · F {energyShare.fatPct}%
                </span>
              </div>
              <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-secondary">
                <div style={{ width: `${energyShare.proteinPct}%`, backgroundColor: "var(--nutrient-protein)" }} />
                <div style={{ width: `${energyShare.carbsPct}%`, backgroundColor: "var(--nutrient-carbs)" }} />
                <div style={{ width: `${energyShare.fatPct}%`, backgroundColor: "var(--nutrient-fat)" }} />
              </div>
            </div>
          </div>
        </div>

        {/* Right: Step 3 Editable Dishes + Step 5 Confirm & Log */}
        <div className="lg:col-span-6 space-y-5">
          <div className="editorial-card p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-semibold text-foreground">
                Detected &amp; Editable Dishes ({items.length})
              </h2>
              <span className="text-xs text-muted-foreground">Tap any item to adjust</span>
            </div>

            {items.length === 0 ? (
              <div className="rounded-xl bg-secondary/60 p-5 text-center text-xs text-muted-foreground space-y-2">
                <Sparkles className="h-5 w-5 mx-auto text-primary" />
                <p>No dishes selected yet. Add ingredients below or choose a pre-annotated sample.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {items.map((item, idx) => {
                  const macros = calculateDishMacros(item);
                  const isSelected = selectedItemId === item.id;
                  return (
                    <div
                      key={item.id}
                      onClick={() => setSelectedItemId(item.id)}
                      className={clsx(
                        "rounded-2xl border p-4 transition-all space-y-3 cursor-pointer",
                        isSelected
                          ? "border-primary bg-sage-soft/35 dark:bg-forest-800"
                          : "border-border bg-card hover:bg-secondary/40"
                      )}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2 flex-1 min-w-0">
                          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-bold">
                            {idx + 1}
                          </span>
                          <input
                            type="text"
                            value={item.name}
                            aria-label={`Edit dish name ${item.name}`}
                            onChange={(e) => updateItem(item.id, { name: e.target.value })}
                            className="w-full bg-transparent text-sm font-semibold text-foreground focus:outline-none border-b border-transparent focus:border-primary"
                          />
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className="text-sm font-bold text-foreground tabular-nums">
                            {macros.calories} kcal
                          </span>
                          <button
                            type="button"
                            aria-label={`Remove ${item.name}`}
                            onClick={(e) => {
                              e.stopPropagation();
                              removeItem(item.id);
                            }}
                            className="rounded-lg p-1 text-muted-foreground hover:bg-destructive/10 hover:text-destructive cursor-pointer"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                        <div className="space-y-1">
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Portion weight</span>
                            <span className="font-semibold tabular-nums">{item.estimatedWeightG} g</span>
                          </div>
                          <input
                            type="range"
                            min={Math.max(10, Math.round(item.baseWeightG * 0.25))}
                            max={Math.round(item.baseWeightG * 2.5)}
                            step={5}
                            value={item.estimatedWeightG}
                            aria-label={`Portion grams for ${item.name}`}
                            onChange={(e) =>
                              updateItem(item.id, { estimatedWeightG: Number(e.target.value) })
                            }
                            className="w-full accent-forest dark:accent-sage cursor-pointer"
                          />
                        </div>

                        <div className="space-y-1">
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Added cooking oil / ghee</span>
                            <span className="font-semibold tabular-nums">{item.addedOilTsp ?? 0} tsp</span>
                          </div>
                          <input
                            type="range"
                            min={0}
                            max={3}
                            step={0.5}
                            value={item.addedOilTsp ?? 0}
                            aria-label={`Added cooking oil teaspoons for ${item.name}`}
                            onChange={(e) =>
                              updateItem(item.id, { addedOilTsp: Number(e.target.value) })
                            }
                            className="w-full accent-tangerine cursor-pointer"
                          />
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-muted-foreground tabular-nums pt-1 border-t border-border/60">
                        <span>
                          P {macros.protein_g}g · C {macros.carbs_g}g · F {macros.fat_g}g · Fiber{" "}
                          {formatUnavailable(macros.fiber_g, "g")}
                        </span>
                        <span className="rounded-full bg-secondary px-2 py-0.5 text-[10px]">
                          {provenanceLabel(item.source)}
                        </span>
                      </div>

                      {isSelected && (
                        <div className="rounded-xl bg-background/80 border border-border p-2.5 text-[11px] text-muted-foreground space-y-1">
                          <p className="flex items-start gap-1.5">
                            <Info className="h-3.5 w-3.5 text-primary shrink-0 mt-0.5" />
                            <span>
                              <strong className="text-foreground">Assumptions:</strong> {item.assumptions}
                            </span>
                          </p>
                          <p>
                            <strong className="text-foreground">Uncertainty:</strong> {item.uncertaintyNote}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {/* Add Missed Ingredient */}
            <div className="pt-3 border-t border-border space-y-2.5">
              <Input
                label="Add missed ingredient or side"
                placeholder="Search e.g. Curd, Roti, Paneer, Banana, Almonds..."
                value={ingredientSearch}
                onChange={(e) => setIngredientSearch(e.target.value)}
              />
              <div className="flex flex-wrap gap-1.5">
                {ingredientSuggestions.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => addIngredient(f)}
                    className="inline-flex items-center gap-1 rounded-full border border-border bg-secondary/70 hover:bg-sage-soft px-2.5 py-1 text-[11px] font-semibold text-foreground transition-colors cursor-pointer"
                  >
                    <Plus className="h-3 w-3 text-primary" /> {f.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Step 5: Confirm & Log */}
          <div className="editorial-card p-5 space-y-4">
            <h2 className="font-display text-xl font-semibold text-foreground">
              Confirm &amp; Save to Diary
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Input
                label="Meal Name"
                value={mealTitle}
                onChange={(e) => setMealTitle(e.target.value)}
              />
              <Select
                label="Meal Category"
                value={mealType}
                onChange={(e) => setMealType(e.target.value as typeof mealType)}
                options={[
                  { label: "Breakfast", value: "breakfast" },
                  { label: "Lunch", value: "lunch" },
                  { label: "Snack", value: "snack" },
                  { label: "Dinner", value: "dinner" },
                ]}
              />
              <Input
                label="Date"
                type="date"
                value={logDate}
                onChange={(e) => setLogDate(e.target.value)}
              />
              <Input
                label="Optional Notes"
                placeholder="e.g., Home cooked, light oil"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button onClick={handleConfirmSave} className="gap-2 flex-1 sm:flex-none">
                <CheckCircle2 className="h-4 w-4" /> Confirm &amp; Save to Diary
              </Button>
              {lastLoggedId && (
                <>
                  <Button variant="outline" size="sm" onClick={handleUndoSave}>
                    Undo Save
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => router.push("/dashboard")}>
                    View Updated Today →
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
