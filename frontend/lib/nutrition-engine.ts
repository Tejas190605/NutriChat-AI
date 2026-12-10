export type DataProvenance =
  | "database"
  | "ai_estimate"
  | "user_entered"
  | "demo_fixture";

export type HouseholdUnit =
  | "g"
  | "ml"
  | "serving"
  | "piece"
  | "slice"
  | "cup"
  | "bowl"
  | "tbsp"
  | "tsp";

export interface NutritionTotals {
  calories: number;
  protein_g: number;
  carbs_g: number;
  fat_g: number;
  fiber_g: number | null;
  sugar_g?: number | null;
  sodium_mg?: number | null;
}

export interface DetectedDishItem {
  id: string;
  name: string;
  preparationMethod?: string;
  quantity: number;
  unit: string;
  estimatedWeightG: number;
  baseWeightG: number;
  baseCalories: number;
  baseProteinG: number;
  baseCarbsG: number;
  baseFatG: number;
  baseFiberG: number | null;
  sugarG?: number | null;
  sodiumMg?: number | null;
  addedOilTsp?: number; // 0 to 3 tsp adjustable oil assumption
  source: DataProvenance;
  referenceSource: string;
  assumptions: string;
  uncertaintyNote: string;
  missingFields?: string[];
  subjectiveConfidenceLabel?: "High visual clarity" | "Moderate visual clarity" | "Low visual clarity";
  region?: {
    x: number; // percentage 0..100
    y: number; // percentage 0..100
    w: number; // percentage 0..100
    h: number; // percentage 0..100
  };
}

export const OIL_KCAL_PER_TSP = 40; // ~4.5g cooking oil = ~40 kcal, 4.5g fat
export const OIL_FAT_G_PER_TSP = 4.5;

export function round1(val: number): number {
  return Math.round(val * 10) / 10;
}

export function calculateDishMacros(item: DetectedDishItem): {
  calories: number;
  protein_g: number;
  carbs_g: number;
  fat_g: number;
  fiber_g: number | null;
} {
  const ratio = item.baseWeightG > 0 ? item.estimatedWeightG / item.baseWeightG : 1;
  const oilTsp = Math.max(0, item.addedOilTsp ?? 0);
  return {
    calories: Math.round(item.baseCalories * ratio + oilTsp * OIL_KCAL_PER_TSP),
    protein_g: round1(item.baseProteinG * ratio),
    carbs_g: round1(item.baseCarbsG * ratio),
    fat_g: round1(item.baseFatG * ratio + oilTsp * OIL_FAT_G_PER_TSP),
    fiber_g: item.baseFiberG !== null ? round1(item.baseFiberG * ratio) : null,
  };
}

export function sumDishes(items: DetectedDishItem[]): {
  calories: number;
  protein_g: number;
  carbs_g: number;
  fat_g: number;
  fiber_g: number | null;
} {
  let calories = 0;
  let protein = 0;
  let carbs = 0;
  let fat = 0;
  let fiber = 0;
  let hasFiber = false;

  for (const item of items) {
    const m = calculateDishMacros(item);
    calories += m.calories;
    protein += m.protein_g;
    carbs += m.carbs_g;
    fat += m.fat_g;
    if (m.fiber_g !== null) {
      fiber += m.fiber_g;
      hasFiber = true;
    }
  }

  return {
    calories: Math.round(calories),
    protein_g: round1(protein),
    carbs_g: round1(carbs),
    fat_g: round1(fat),
    fiber_g: hasFiber ? round1(fiber) : null,
  };
}

export function computeMacroEnergyShare(
  proteinG: number,
  carbsG: number,
  fatG: number
): { proteinPct: number; carbsPct: number; fatPct: number } {
  const pKcal = Math.max(0, proteinG * 4);
  const cKcal = Math.max(0, carbsG * 4);
  const fKcal = Math.max(0, fatG * 9);
  const total = pKcal + cKcal + fKcal;
  if (total <= 0) {
    return { proteinPct: 0, carbsPct: 0, fatPct: 0 };
  }
  const proteinPct = Math.round((pKcal / total) * 100);
  const carbsPct = Math.round((cKcal / total) * 100);
  const fatPct = Math.max(0, 100 - proteinPct - carbsPct);
  return { proteinPct, carbsPct, fatPct };
}

export function scaleBaseFood(
  food: {
    calories: number;
    protein_g: number;
    carbs_g: number;
    fat_g: number;
    fiber_g: number | null;
  },
  multiplier: number
) {
  const safeMult = Math.max(0, multiplier);
  return {
    calories: Math.round(food.calories * safeMult),
    protein_g: round1(food.protein_g * safeMult),
    carbs_g: round1(food.carbs_g * safeMult),
    fat_g: round1(food.fat_g * safeMult),
    fiber_g: food.fiber_g !== null ? round1(food.fiber_g * safeMult) : null,
  };
}

export function formatUnavailable(val: number | null | undefined, unit = ""): string {
  if (val === null || val === undefined || Number.isNaN(val)) {
    return "Not estimated";
  }
  return unit ? `${val} ${unit}` : String(val);
}

/**
 * Only converts household units when documented per-food conversions or explicit density exist.
 * Returns null if conversion is unsupported for that food.
 */
export function convertHouseholdUnitToGrams(
  unit: HouseholdUnit,
  quantity: number,
  options: {
    pieceGrams?: number;
    sliceGrams?: number;
    cupGrams?: number;
    bowlGrams?: number;
    densityGPerMl?: number;
  }
): number | null {
  const q = Math.max(0, quantity);
  switch (unit) {
    case "g":
      return round1(q);
    case "ml":
      return options.densityGPerMl ? round1(q * options.densityGPerMl) : null;
    case "piece":
      return options.pieceGrams ? round1(q * options.pieceGrams) : null;
    case "slice":
      return options.sliceGrams
        ? round1(q * options.sliceGrams)
        : options.pieceGrams
          ? round1(q * options.pieceGrams)
          : null;
    case "cup":
      return options.cupGrams ? round1(q * options.cupGrams) : null;
    case "bowl":
      return options.bowlGrams ? round1(q * options.bowlGrams) : null;
    case "tbsp":
      return options.densityGPerMl ? round1(q * 15 * options.densityGPerMl) : round1(q * 15);
    case "tsp":
      return options.densityGPerMl ? round1(q * 5 * options.densityGPerMl) : round1(q * 5);
    default:
      return null;
  }
}

export function provenanceLabel(source: DataProvenance): string {
  switch (source) {
    case "database":
      return "Reference entry";
    case "ai_estimate":
      return "AI estimate";
    case "user_entered":
      return "User entered";
    case "demo_fixture":
      return "Sample fixture";
  }
}
