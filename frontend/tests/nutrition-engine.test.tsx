import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
import {
  calculateDishMacros,
  computeMacroEnergyShare,
  convertHouseholdUnitToGrams,
  formatUnavailable,
  scaleBaseFood,
  sumDishes,
  DetectedDishItem,
} from "@/lib/nutrition-engine";
import {
  BASE_FOOD_RECORDS,
  FOOD_REFERENCE_ITEMS,
  NUTRITION_SCENARIOS,
  SAMPLE_SCAN_MEALS,
  build30DayMealHistory,
} from "@/lib/demo-nutrition-data";

describe("Nutrition Engine & Demo Dataset", () => {
  it("scales base food calories and macros proportionally", () => {
    const scaled = scaleBaseFood(
      { calories: 200, protein_g: 10, carbs_g: 25, fat_g: 6, fiber_g: 4 },
      1.5
    );
    expect(scaled).toEqual({
      calories: 300,
      protein_g: 15,
      carbs_g: 37.5,
      fat_g: 9,
      fiber_g: 6,
    });
  });

  it("recalculates dish macros when portion weight and cooking oil change", () => {
    const item: DetectedDishItem = {
      id: "d1",
      name: "Dal",
      quantity: 1,
      unit: "bowl",
      estimatedWeightG: 200,
      baseWeightG: 100,
      baseCalories: 100,
      baseProteinG: 5,
      baseCarbsG: 15,
      baseFatG: 1,
      baseFiberG: 3,
      addedOilTsp: 1,
      source: "demo_fixture",
      referenceSource: "Test",
      assumptions: "Test",
      uncertaintyNote: "Test",
    };
    const m = calculateDishMacros(item);
    expect(m.calories).toBe(240); // 200 + 40 from 1 tsp oil
    expect(m.protein_g).toBe(10);
    expect(m.fat_g).toBe(6.5); // 2 + 4.5
  });

  it("preserves null unavailable nutrients instead of coercing to zero", () => {
    const item: DetectedDishItem = {
      id: "d2",
      name: "Custom",
      quantity: 1,
      unit: "serving",
      estimatedWeightG: 100,
      baseWeightG: 100,
      baseCalories: 150,
      baseProteinG: 10,
      baseCarbsG: 20,
      baseFatG: 3,
      baseFiberG: null,
      source: "ai_estimate",
      referenceSource: "AI",
      assumptions: "None",
      uncertaintyNote: "None",
    };
    const totals = sumDishes([item]);
    expect(totals.fiber_g).toBeNull();
    expect(formatUnavailable(totals.fiber_g, "g")).toBe("Not estimated");
  });

  it("only converts household units when documented conversions exist", () => {
    expect(convertHouseholdUnitToGrams("piece", 2, { pieceGrams: 40 })).toBe(80);
    expect(convertHouseholdUnitToGrams("cup", 1, {})).toBeNull();
    expect(convertHouseholdUnitToGrams("ml", 200, { densityGPerMl: 1 })).toBe(200);
    expect(convertHouseholdUnitToGrams("ml", 200, {})).toBeNull();
  });

  it("computes macro energy shares summing to 100%", () => {
    const share = computeMacroEnergyShare(30, 50, 15);
    expect(share.proteinPct + share.carbsPct + share.fatPct).toBe(100);
  });

  it("maintains 25 unique scenarios, 30 unique base foods, 105 food refs, and 120 30-day meals", () => {
    expect(NUTRITION_SCENARIOS).toHaveLength(25);
    expect(BASE_FOOD_RECORDS).toHaveLength(30);
    expect(FOOD_REFERENCE_ITEMS).toHaveLength(105);
    expect(SAMPLE_SCAN_MEALS.length).toBeGreaterThanOrEqual(6);
    expect(build30DayMealHistory()).toHaveLength(120);
  });

  it("ensures every base food has a unique, locally existing WebP asset with zero duplicates", () => {
    const publicDir = path.join(process.cwd(), "public");
    const uniqueUrls = new Set(BASE_FOOD_RECORDS.map((b) => b.imageUrl));
    expect(uniqueUrls.size).toBe(30);

    for (const item of [...BASE_FOOD_RECORDS, ...NUTRITION_SCENARIOS, ...SAMPLE_SCAN_MEALS]) {
      const cleanPath = item.imageUrl.replace(/^\/+/, "");
      expect(fs.existsSync(path.join(publicDir, cleanPath)), `Missing asset ${item.imageUrl}`).toBe(true);
    }
  });
});
