import { DetectedDishItem, HouseholdUnit } from "./nutrition-engine";

export interface NutritionFoodRef {
  id: string;
  baseId: string;
  name: string;
  category: string;
  cuisine: "Indian" | "International" | "Universal";
  serving: string;
  baseGrams: number;
  calories: number;
  protein_g: number;
  carbs_g: number;
  fat_g: number;
  fiber_g: number;
  imageUrl: string;
  provenanceNote?: string;
  referenceSource: string;
  supportedUnits: HouseholdUnit[];
  unitWeights?: {
    pieceGrams?: number;
    sliceGrams?: number;
    cupGrams?: number;
    bowlGrams?: number;
    densityGPerMl?: number;
  };
}

export interface BaseFoodRecord {
  id: string;
  name: string;
  category: string;
  cuisine: "Indian" | "International" | "Universal";
  serving: string;
  baseGrams: number;
  calories: number;
  protein_g: number;
  carbs_g: number;
  fat_g: number;
  fiber_g: number;
  imageUrl: string;
  provenanceNote?: string;
  referenceSource: string;
  supportedUnits: HouseholdUnit[];
  unitWeights?: {
    pieceGrams?: number;
    sliceGrams?: number;
    cupGrams?: number;
    bowlGrams?: number;
    densityGPerMl?: number;
  };
}

export interface NutritionScenario {
  id: string;
  title: string;
  category:
    | "Breakfast"
    | "Lunch"
    | "Dinner"
    | "Snack"
    | "Workout"
    | "Hydration"
    | "Analysis";
  dietaryTags: string[];
  meal_type: "breakfast" | "lunch" | "dinner" | "snack";
  complexity: "Standard" | "Targeted" | "Comparative";
  description: string;
  calories: number;
  protein_g: number;
  carbs_g: number;
  fat_g: number;
  fiber_g: number;
  hydration_ml?: number;
  source: "manual" | "whatsapp_sim";
  insight: string;
  assumptions: string;
  imageUrl: string;
  items: Array<{ name: string; serving: string; calories: number; protein_g: number; carbs_g: number; fat_g: number }>;
}

export interface DemoNutritionProfile {
  id: string;
  name: string;
  goalLabel: string;
  summary: string;
  calorieTarget: number;
  proteinTarget: number;
  carbsTarget: number;
  fatTarget: number;
  fiberTarget: number;
  hydrationTargetMl: number;
}

export interface SampleScanMeal {
  id: string;
  title: string;
  subtitle: string;
  cuisine: string;
  imageUrl: string;
  mealType: "breakfast" | "lunch" | "dinner" | "snack";
  hasAnnotatedRegions: boolean;
  note: string;
  items: DetectedDishItem[];
}

export const NUTRITION_PROFILES: DemoNutritionProfile[] = [
  {
    id: "prof-balanced",
    name: "Aarav Verma (Synthetic)",
    goalLabel: "Balanced Maintenance (2,100 kcal)",
    summary: "Steady home-cooked Indian & international meals around 2,100 kcal.",
    calorieTarget: 2100,
    proteinTarget: 130,
    carbsTarget: 230,
    fatTarget: 68,
    fiberTarget: 30,
    hydrationTargetMl: 2750,
  },
  {
    id: "prof-muscle",
    name: "Meera Nair (Synthetic)",
    goalLabel: "Strength & Recovery (2,650 kcal)",
    summary: "Higher protein & complex carbohydrate intake supporting resistance sessions.",
    calorieTarget: 2650,
    proteinTarget: 185,
    carbsTarget: 295,
    fatTarget: 78,
    fiberTarget: 34,
    hydrationTargetMl: 3250,
  },
  {
    id: "prof-cut",
    name: "Rohan Kulkarni (Synthetic)",
    goalLabel: "Moderate Deficit (1,750 kcal)",
    summary: "Volume-rich, protein-conscious everyday eating target.",
    calorieTarget: 1750,
    proteinTarget: 140,
    carbsTarget: 165,
    fatTarget: 55,
    fiberTarget: 28,
    hydrationTargetMl: 2500,
  },
];

export const BASE_FOOD_RECORDS: BaseFoodRecord[] = [
  {
    id: "BASE-01",
    name: "Rolled Oats",
    category: "Grains",
    cuisine: "Universal",
    serving: "50g dry",
    baseGrams: 50,
    calories: 190,
    protein_g: 6.5,
    carbs_g: 34.0,
    fat_g: 3.5,
    fiber_g: 5.0,
    imageUrl: "/media/foods/rolled-oats.webp",
    referenceSource: "USDA FoodData Central (Oats, raw)",
    supportedUnits: ["g", "cup", "tbsp"],
    unitWeights: { cupGrams: 80 },
  },
  {
    id: "BASE-02",
    name: "Whole Egg (Boiled)",
    category: "Protein Foods",
    cuisine: "Universal",
    serving: "1 large (50g)",
    baseGrams: 50,
    calories: 72,
    protein_g: 6.3,
    carbs_g: 0.4,
    fat_g: 5.0,
    fiber_g: 0,
    imageUrl: "/media/foods/boiled-eggs.webp",
    referenceSource: "USDA FoodData Central (Egg, whole, boiled)",
    supportedUnits: ["piece", "g"],
    unitWeights: { pieceGrams: 50 },
  },
  {
    id: "BASE-03",
    name: "Egg Whites",
    category: "Protein Foods",
    cuisine: "Universal",
    serving: "100g",
    baseGrams: 100,
    calories: 52,
    protein_g: 11.0,
    carbs_g: 0.7,
    fat_g: 0.2,
    fiber_g: 0,
    imageUrl: "/media/foods/egg-whites.webp",
    provenanceNote: "Illustrative dish image",
    referenceSource: "USDA FoodData Central (Egg white)",
    supportedUnits: ["g", "piece", "cup"],
    unitWeights: { pieceGrams: 33, cupGrams: 243 },
  },
  {
    id: "BASE-04",
    name: "Grilled Chicken Breast",
    category: "Protein Foods",
    cuisine: "International",
    serving: "150g cooked",
    baseGrams: 150,
    calories: 248,
    protein_g: 46.5,
    carbs_g: 0,
    fat_g: 5.4,
    fiber_g: 0,
    imageUrl: "/media/foods/grilled-chicken.webp",
    referenceSource: "USDA FoodData Central (Chicken breast, grilled)",
    supportedUnits: ["g", "serving"],
  },
  {
    id: "BASE-05",
    name: "Wild Atlantic Salmon",
    category: "Protein Foods",
    cuisine: "International",
    serving: "150g cooked",
    baseGrams: 150,
    calories: 280,
    protein_g: 38.0,
    carbs_g: 0,
    fat_g: 13.0,
    fiber_g: 0,
    imageUrl: "/media/foods/salmon-fillet.webp",
    referenceSource: "USDA FoodData Central (Salmon, cooked)",
    supportedUnits: ["g", "serving"],
  },
  {
    id: "BASE-06",
    name: "Paneer (Low-Fat)",
    category: "Dairy",
    cuisine: "Indian",
    serving: "100g",
    baseGrams: 100,
    calories: 215,
    protein_g: 19.0,
    carbs_g: 3.5,
    fat_g: 14.0,
    fiber_g: 0,
    imageUrl: "/media/foods/paneer-cubes.webp",
    referenceSource: "Reference Dairy Estimate (Low-fat cottage cheese)",
    supportedUnits: ["g", "serving", "cup"],
    unitWeights: { cupGrams: 150 },
  },
  {
    id: "BASE-07",
    name: "Greek Yogurt (0%)",
    category: "Dairy",
    cuisine: "International",
    serving: "170g cup",
    baseGrams: 170,
    calories: 100,
    protein_g: 17.0,
    carbs_g: 6.0,
    fat_g: 0.5,
    fiber_g: 0,
    imageUrl: "/media/foods/greek-yogurt.webp",
    referenceSource: "USDA FoodData Central (Greek yogurt, nonfat)",
    supportedUnits: ["g", "cup", "bowl", "tbsp"],
    unitWeights: { cupGrams: 170, bowlGrams: 200 },
  },
  {
    id: "BASE-08",
    name: "Firm Tofu",
    category: "Protein Foods",
    cuisine: "International",
    serving: "150g",
    baseGrams: 150,
    calories: 135,
    protein_g: 15.0,
    carbs_g: 3.0,
    fat_g: 7.5,
    fiber_g: 1.5,
    imageUrl: "/media/foods/tofu-cubes.webp",
    referenceSource: "USDA FoodData Central (Tofu, firm)",
    supportedUnits: ["g", "serving", "cup"],
    unitWeights: { cupGrams: 126 },
  },
  {
    id: "BASE-09",
    name: "Cooked Quinoa",
    category: "Grains",
    cuisine: "International",
    serving: "1 cup (185g)",
    baseGrams: 185,
    calories: 222,
    protein_g: 8.1,
    carbs_g: 39.4,
    fat_g: 3.6,
    fiber_g: 5.2,
    imageUrl: "/media/foods/cooked-quinoa.webp",
    referenceSource: "USDA FoodData Central (Quinoa, cooked)",
    supportedUnits: ["g", "cup", "bowl"],
    unitWeights: { cupGrams: 185, bowlGrams: 220 },
  },
  {
    id: "BASE-10",
    name: "Steamed Basmati Rice",
    category: "Grains",
    cuisine: "Indian",
    serving: "1 cup (160g)",
    baseGrams: 160,
    calories: 205,
    protein_g: 4.3,
    carbs_g: 44.5,
    fat_g: 0.4,
    fiber_g: 0.6,
    imageUrl: "/media/foods/basmati-rice.webp",
    referenceSource: "USDA FoodData Central (White rice, cooked)",
    supportedUnits: ["g", "cup", "bowl"],
    unitWeights: { cupGrams: 160, bowlGrams: 200 },
  },
  {
    id: "BASE-11",
    name: "Brown Rice (Cooked)",
    category: "Grains",
    cuisine: "Universal",
    serving: "1 cup (195g)",
    baseGrams: 195,
    calories: 216,
    protein_g: 5.0,
    carbs_g: 44.8,
    fat_g: 1.8,
    fiber_g: 3.5,
    imageUrl: "/media/foods/brown-rice.webp",
    referenceSource: "USDA FoodData Central (Brown rice, cooked)",
    supportedUnits: ["g", "cup", "bowl"],
    unitWeights: { cupGrams: 195, bowlGrams: 220 },
  },
  {
    id: "BASE-12",
    name: "Whole Wheat Roti (Chapati)",
    category: "Grains",
    cuisine: "Indian",
    serving: "1 medium (40g)",
    baseGrams: 40,
    calories: 105,
    protein_g: 3.5,
    carbs_g: 21.0,
    fat_g: 0.8,
    fiber_g: 2.8,
    imageUrl: "/media/foods/chapati-roti.webp",
    referenceSource: "Indian Home-Style Chapati Reference (40g atta)",
    supportedUnits: ["piece", "g"],
    unitWeights: { pieceGrams: 40 },
  },
  {
    id: "BASE-13",
    name: "Moong Dal (Cooked)",
    category: "Legumes",
    cuisine: "Indian",
    serving: "1 bowl (200g)",
    baseGrams: 200,
    calories: 212,
    protein_g: 14.2,
    carbs_g: 38.6,
    fat_g: 0.8,
    fiber_g: 15.0,
    imageUrl: "/media/foods/moong-dal.webp",
    referenceSource: "Standard Cooked Yellow Lentil Reference",
    supportedUnits: ["bowl", "cup", "g"],
    unitWeights: { bowlGrams: 200, cupGrams: 200 },
  },
  {
    id: "BASE-14",
    name: "Rajma (Kidney Bean Curry)",
    category: "Legumes",
    cuisine: "Indian",
    serving: "1 bowl (180g)",
    baseGrams: 180,
    calories: 225,
    protein_g: 15.0,
    carbs_g: 40.0,
    fat_g: 0.9,
    fiber_g: 11.5,
    imageUrl: "/media/foods/rajma-chawal.webp",
    referenceSource: "USDA Kidney Beans + Home Gravy Reference",
    supportedUnits: ["bowl", "cup", "g"],
    unitWeights: { bowlGrams: 180, cupGrams: 180 },
  },
  {
    id: "BASE-15",
    name: "Chickpeas (Boiled)",
    category: "Legumes",
    cuisine: "Universal",
    serving: "120g",
    baseGrams: 120,
    calories: 196,
    protein_g: 10.6,
    carbs_g: 32.8,
    fat_g: 3.1,
    fiber_g: 9.0,
    imageUrl: "/media/foods/chickpea-bowl.webp",
    referenceSource: "USDA FoodData Central (Chickpeas, boiled)",
    supportedUnits: ["g", "cup", "bowl"],
    unitWeights: { cupGrams: 164, bowlGrams: 180 },
  },
  {
    id: "BASE-16",
    name: "Whey Protein Isolate",
    category: "Protein Foods",
    cuisine: "Universal",
    serving: "1 scoop (30g)",
    baseGrams: 30,
    calories: 115,
    protein_g: 27.0,
    carbs_g: 1.5,
    fat_g: 0.5,
    fiber_g: 0,
    imageUrl: "/media/foods/whey-protein.webp",
    referenceSource: "Standard Whey Isolate Label Reference",
    supportedUnits: ["serving", "g"],
  },
  {
    id: "BASE-17",
    name: "Banana",
    category: "Fruits",
    cuisine: "Universal",
    serving: "1 medium (118g)",
    baseGrams: 118,
    calories: 105,
    protein_g: 1.3,
    carbs_g: 27.0,
    fat_g: 0.4,
    fiber_g: 3.1,
    imageUrl: "/media/foods/banana.webp",
    referenceSource: "USDA FoodData Central (Banana, raw)",
    supportedUnits: ["piece", "g"],
    unitWeights: { pieceGrams: 118 },
  },
  {
    id: "BASE-18",
    name: "Apple",
    category: "Fruits",
    cuisine: "Universal",
    serving: "1 medium (182g)",
    baseGrams: 182,
    calories: 95,
    protein_g: 0.5,
    carbs_g: 25.0,
    fat_g: 0.3,
    fiber_g: 4.4,
    imageUrl: "/media/foods/apple.webp",
    referenceSource: "USDA FoodData Central (Apple, raw)",
    supportedUnits: ["piece", "g"],
    unitWeights: { pieceGrams: 182 },
  },
  {
    id: "BASE-19",
    name: "Blueberries & Mixed Berries",
    category: "Fruits",
    cuisine: "Universal",
    serving: "100g",
    baseGrams: 100,
    calories: 57,
    protein_g: 0.7,
    carbs_g: 14.5,
    fat_g: 0.3,
    fiber_g: 2.4,
    imageUrl: "/media/foods/blueberries.webp",
    referenceSource: "USDA FoodData Central (Blueberries, raw)",
    supportedUnits: ["g", "cup"],
    unitWeights: { cupGrams: 148 },
  },
  {
    id: "BASE-20",
    name: "Avocado",
    category: "Fruits",
    cuisine: "International",
    serving: "0.5 fruit (75g)",
    baseGrams: 75,
    calories: 120,
    protein_g: 1.5,
    carbs_g: 6.4,
    fat_g: 11.0,
    fiber_g: 5.0,
    imageUrl: "/media/foods/avocado.webp",
    referenceSource: "USDA FoodData Central (Avocado, raw)",
    supportedUnits: ["g", "slice", "piece"],
    unitWeights: { pieceGrams: 150, sliceGrams: 25 },
  },
  {
    id: "BASE-21",
    name: "Almonds (Roasted)",
    category: "Nuts and Seeds",
    cuisine: "Universal",
    serving: "28g handful",
    baseGrams: 28,
    calories: 164,
    protein_g: 6.0,
    carbs_g: 6.1,
    fat_g: 14.2,
    fiber_g: 3.5,
    imageUrl: "/media/foods/almonds-nuts.webp",
    referenceSource: "USDA FoodData Central (Almonds, roasted)",
    supportedUnits: ["g", "tbsp"],
  },
  {
    id: "BASE-22",
    name: "Peanut Butter (Natural)",
    category: "Nuts and Seeds",
    cuisine: "Universal",
    serving: "1 tbsp (16g)",
    baseGrams: 16,
    calories: 94,
    protein_g: 4.0,
    carbs_g: 3.2,
    fat_g: 8.0,
    fiber_g: 1.1,
    imageUrl: "/media/foods/peanut-butter.webp",
    referenceSource: "USDA FoodData Central (Peanut butter)",
    supportedUnits: ["tbsp", "tsp", "g"],
  },
  {
    id: "BASE-23",
    name: "Steamed Broccoli",
    category: "Vegetables",
    cuisine: "Universal",
    serving: "150g",
    baseGrams: 150,
    calories: 51,
    protein_g: 3.7,
    carbs_g: 10.5,
    fat_g: 0.6,
    fiber_g: 4.8,
    imageUrl: "/media/foods/broccoli.webp",
    referenceSource: "USDA FoodData Central (Broccoli, steamed)",
    supportedUnits: ["g", "cup", "bowl"],
    unitWeights: { cupGrams: 156, bowlGrams: 180 },
  },
  {
    id: "BASE-24",
    name: "Spinach & Greens Sabzi",
    category: "Vegetables",
    cuisine: "Indian",
    serving: "150g",
    baseGrams: 150,
    calories: 65,
    protein_g: 4.5,
    carbs_g: 6.5,
    fat_g: 2.2,
    fiber_g: 3.8,
    imageUrl: "/media/foods/spinach-sabzi.webp",
    referenceSource: "USDA Spinach + Light Oil Estimate",
    supportedUnits: ["g", "bowl", "cup"],
    unitWeights: { bowlGrams: 150, cupGrams: 180 },
  },
  {
    id: "BASE-25",
    name: "Sweet Potato (Baked)",
    category: "Vegetables",
    cuisine: "Universal",
    serving: "150g",
    baseGrams: 150,
    calories: 135,
    protein_g: 3.0,
    carbs_g: 31.0,
    fat_g: 0.2,
    fiber_g: 4.5,
    imageUrl: "/media/foods/sweet-potato.webp",
    referenceSource: "USDA FoodData Central (Sweet potato, baked)",
    supportedUnits: ["g", "piece"],
    unitWeights: { pieceGrams: 130 },
  },
  {
    id: "BASE-26",
    name: "Masala Dosa (with Potato Filling)",
    category: "Indian Meals",
    cuisine: "Indian",
    serving: "1 crepe (180g)",
    baseGrams: 180,
    calories: 365,
    protein_g: 7.5,
    carbs_g: 56.0,
    fat_g: 12.0,
    fiber_g: 4.2,
    imageUrl: "/media/foods/masala-dosa.webp",
    referenceSource: "South Indian Restaurant/Home Composite Estimate",
    supportedUnits: ["piece", "g"],
    unitWeights: { pieceGrams: 180 },
  },
  {
    id: "BASE-27",
    name: "Idli & Sambar",
    category: "Indian Meals",
    cuisine: "Indian",
    serving: "2 idlis + 150ml sambar",
    baseGrams: 230,
    calories: 245,
    protein_g: 8.2,
    carbs_g: 46.0,
    fat_g: 3.0,
    fiber_g: 4.5,
    imageUrl: "/media/foods/idli-sambar.webp",
    referenceSource: "South Indian Fermented Rice-Lentil Estimate",
    supportedUnits: ["serving", "g"],
  },
  {
    id: "BASE-28",
    name: "Whole-Wheat Pasta (Tomato Basil)",
    category: "Grains",
    cuisine: "International",
    serving: "220g cooked",
    baseGrams: 220,
    calories: 340,
    protein_g: 12.0,
    carbs_g: 62.0,
    fat_g: 4.5,
    fiber_g: 7.5,
    imageUrl: "/media/foods/pasta-basil.webp",
    referenceSource: "USDA Whole-Wheat Pasta + Marinara Estimate",
    supportedUnits: ["g", "bowl", "cup"],
    unitWeights: { bowlGrams: 220, cupGrams: 140 },
  },
  {
    id: "BASE-29",
    name: "Green Tea (Brewed)",
    category: "Beverages",
    cuisine: "Universal",
    serving: "250ml cup",
    baseGrams: 250,
    calories: 2,
    protein_g: 0,
    carbs_g: 0.4,
    fat_g: 0,
    fiber_g: 0,
    imageUrl: "/media/foods/green-tea.webp",
    referenceSource: "USDA FoodData Central (Tea, green, brewed)",
    supportedUnits: ["ml", "cup"],
    unitWeights: { cupGrams: 250, densityGPerMl: 1.0 },
  },
  {
    id: "BASE-30",
    name: "Black Coffee (Unsweetened)",
    category: "Beverages",
    cuisine: "Universal",
    serving: "240ml cup",
    baseGrams: 240,
    calories: 5,
    protein_g: 0.3,
    carbs_g: 0,
    fat_g: 0,
    fiber_g: 0,
    imageUrl: "/media/foods/black-coffee.webp",
    referenceSource: "USDA FoodData Central (Coffee, brewed)",
    supportedUnits: ["ml", "cup"],
    unitWeights: { cupGrams: 240, densityGPerMl: 1.0 },
  },
];

// Preserves the 105 FD-001..FD-105 portion-variant catalog from the 25 original base foods + 5 beverages
export const FOOD_REFERENCE_ITEMS: NutritionFoodRef[] = (() => {
  const list: NutritionFoodRef[] = [];
  const modifiers: Array<[string, number]> = [
    ["Standard Serving", 1.0],
    ["Half Portion", 0.5],
    ["1.5x Portion", 1.5],
    ["Double Portion (2x)", 2.0],
  ];
  let idx = 1;
  for (const base of BASE_FOOD_RECORDS.slice(0, 25)) {
    for (const [modLabel, mult] of modifiers) {
      list.push({
        id: `FD-${String(idx).padStart(3, "0")}`,
        baseId: base.id,
        name: mult === 1.0 ? base.name : `${base.name} — ${modLabel}`,
        category: base.category,
        cuisine: base.cuisine,
        serving: mult === 1.0 ? base.serving : `${mult}x (${base.serving})`,
        baseGrams: Math.round(base.baseGrams * mult),
        calories: Math.round(base.calories * mult),
        protein_g: Math.round(base.protein_g * mult * 10) / 10,
        carbs_g: Math.round(base.carbs_g * mult * 10) / 10,
        fat_g: Math.round(base.fat_g * mult * 10) / 10,
        fiber_g: Math.round(base.fiber_g * mult * 10) / 10,
        imageUrl: base.imageUrl,
        referenceSource: base.referenceSource,
        supportedUnits: base.supportedUnits,
        unitWeights: base.unitWeights,
      });
      idx += 1;
    }
  }
  const extras = [
    { ...BASE_FOOD_RECORDS[25], id: "FD-101" },
    { ...BASE_FOOD_RECORDS[26], id: "FD-102" },
    { ...BASE_FOOD_RECORDS[27], id: "FD-103" },
    { ...BASE_FOOD_RECORDS[28], id: "FD-104" },
    { ...BASE_FOOD_RECORDS[29], id: "FD-105" },
  ];
  for (const ex of extras) {
    list.push({
      id: ex.id,
      baseId: ex.id,
      name: ex.name,
      category: ex.category,
      cuisine: ex.cuisine,
      serving: ex.serving,
      baseGrams: ex.baseGrams,
      calories: ex.calories,
      protein_g: ex.protein_g,
      carbs_g: ex.carbs_g,
      fat_g: ex.fat_g,
      fiber_g: ex.fiber_g,
      imageUrl: ex.imageUrl,
      referenceSource: ex.referenceSource,
      supportedUnits: ex.supportedUnits,
      unitWeights: ex.unitWeights,
    });
  }
  return list;
})();

export const NUTRITION_SCENARIOS: NutritionScenario[] = [
  {
    id: "NC-01",
    title: "Balanced Breakfast — Oats, Chia & Eggs",
    category: "Breakfast",
    dietaryTags: ["High-Fiber", "Balanced"],
    meal_type: "breakfast",
    complexity: "Standard",
    description: "Rolled oats with almond milk, 2 boiled eggs, and chia seeds.",
    calories: 430,
    protein_g: 22,
    carbs_g: 46,
    fat_g: 16,
    fiber_g: 8,
    source: "manual",
    insight: "Steady complex-carb & complete protein morning release.",
    assumptions: "50g dry oats cooked in 200ml unsweetened almond milk + 2 large eggs + 1 tbsp chia.",
    imageUrl: "/media/foods/rolled-oats.webp",
    items: [
      { name: "Rolled Oats & Berries", serving: "50g dry", calories: 220, protein_g: 7, carbs_g: 38, fat_g: 4 },
      { name: "2 Boiled Eggs", serving: "100g", calories: 144, protein_g: 12.6, carbs_g: 0.8, fat_g: 10 },
      { name: "Chia Seeds", serving: "1 tbsp (12g)", calories: 66, protein_g: 2.4, carbs_g: 7.2, fat_g: 2 },
    ],
  },
  {
    id: "NC-02",
    title: "High-Protein Breakfast — Egg Omelette & Toast",
    category: "Breakfast",
    dietaryTags: ["High-Protein", "Quick"],
    meal_type: "breakfast",
    complexity: "Targeted",
    description: "4 egg whites, 1 whole egg, spinach, and 2 slices whole-grain toast.",
    calories: 410,
    protein_g: 36,
    carbs_g: 32,
    fat_g: 12,
    fiber_g: 5,
    source: "whatsapp_sim",
    insight: "35% of calories from protein for lasting morning satiety.",
    assumptions: "Cooked with 1 tsp olive oil; standard 35g whole-grain slices.",
    imageUrl: "/media/foods/eggs-toast.webp",
    items: [
      { name: "Egg White & Whole Egg Omelette", serving: "180g", calories: 185, protein_g: 24, carbs_g: 2, fat_g: 8.5 },
      { name: "Whole-Grain Toast", serving: "2 slices (70g)", calories: 190, protein_g: 9, carbs_g: 28, fat_g: 2.5 },
      { name: "Sauteed Spinach", serving: "60g", calories: 35, protein_g: 3, carbs_g: 2, fat_g: 1 },
    ],
  },
  {
    id: "NC-03",
    title: "Vegetarian Breakfast — Paneer Paratha & Curd",
    category: "Breakfast",
    dietaryTags: ["Vegetarian", "Indian"],
    meal_type: "breakfast",
    complexity: "Standard",
    description: "Whole-wheat paneer paratha (120g) with plain yogurt.",
    calories: 490,
    protein_g: 20,
    carbs_g: 54,
    fat_g: 21,
    fiber_g: 6,
    source: "manual",
    insight: "Calcium- and protein-rich traditional vegetarian morning meal.",
    assumptions: "1 stuffed paratha brushed with 1 tsp ghee + 120g plain curd.",
    imageUrl: "/media/foods/paratha-plate.webp",
    items: [
      { name: "Paneer Stuffed Paratha", serving: "1 piece (120g)", calories: 380, protein_g: 14, carbs_g: 46, fat_g: 16 },
      { name: "Plain Curd (Dahi)", serving: "120g bowl", calories: 110, protein_g: 6, carbs_g: 8, fat_g: 5 },
    ],
  },
  {
    id: "NC-04",
    title: "Plant-Forward Breakfast — Tofu & Avocado Toast",
    category: "Breakfast",
    dietaryTags: ["Vegan", "Plant-Based"],
    meal_type: "breakfast",
    complexity: "Targeted",
    description: "Spiced firm tofu (150g) with sourdough and mashed avocado.",
    calories: 445,
    protein_g: 24,
    carbs_g: 38,
    fat_g: 22,
    fiber_g: 9,
    source: "manual",
    insight: "Complete plant protein paired with monounsaturated avocado fats.",
    assumptions: "150g firm tofu, 1 slice artisan sourdough, 0.5 medium avocado.",
    imageUrl: "/media/foods/avocado-eggs.webp",
    items: [
      { name: "Spiced Tofu Scramble", serving: "150g", calories: 155, protein_g: 16, carbs_g: 4, fat_g: 9 },
      { name: "Avocado Sourdough Toast", serving: "1 slice + 75g avo", calories: 290, protein_g: 8, carbs_g: 34, fat_g: 13 },
    ],
  },
  {
    id: "NC-05",
    title: "Indian Breakfast — Masala Dosa & Sambar",
    category: "Breakfast",
    dietaryTags: ["Vegetarian", "Indian", "South Indian"],
    meal_type: "breakfast",
    complexity: "Standard",
    description: "Crispy fermented rice-lentil dosa with potato masala, sambar, and chutney.",
    calories: 420,
    protein_g: 12,
    carbs_g: 68,
    fat_g: 11,
    fiber_g: 7,
    source: "whatsapp_sim",
    insight: "Fermented batter paired with lentil sambar improves amino acid balance.",
    assumptions: "1 medium dosa (160g), 150ml vegetable sambar, 2 tbsp coconut chutney.",
    imageUrl: "/media/foods/masala-dosa.webp",
    items: [
      { name: "Masala Dosa", serving: "1 medium (160g)", calories: 280, protein_g: 6.5, carbs_g: 48, fat_g: 7 },
      { name: "Toor Dal Sambar", serving: "150ml bowl", calories: 85, protein_g: 4.5, carbs_g: 15, fat_g: 1.5 },
      { name: "Coconut Chutney", serving: "30g", calories: 55, protein_g: 1, carbs_g: 5, fat_g: 2.5 },
    ],
  },
  {
    id: "NC-06",
    title: "Balanced Lunch — Grilled Chicken & Greens",
    category: "Lunch",
    dietaryTags: ["High-Protein", "Balanced"],
    meal_type: "lunch",
    complexity: "Standard",
    description: "150g grilled chicken breast, quinoa, avocado, and crisp greens.",
    calories: 560,
    protein_g: 46,
    carbs_g: 48,
    fat_g: 18,
    fiber_g: 8,
    source: "manual",
    insight: "Well-proportioned macro split for steady afternoon energy.",
    assumptions: "150g skinless chicken breast + 1 cup quinoa + light vinaigrette.",
    imageUrl: "/media/foods/chicken-salad.webp",
    items: [
      { name: "Grilled Chicken Breast", serving: "150g", calories: 248, protein_g: 40, carbs_g: 0, fat_g: 5.4 },
      { name: "Quinoa & Mixed Greens", serving: "220g", calories: 312, protein_g: 6, carbs_g: 48, fat_g: 12.6 },
    ],
  },
  {
    id: "NC-07",
    title: "Vegetarian Lunch — Rajma Chawal & Salad",
    category: "Lunch",
    dietaryTags: ["Vegetarian", "Indian", "High-Fiber"],
    meal_type: "lunch",
    complexity: "Standard",
    description: "Red kidney bean curry with steamed basmati rice and cucumber salad.",
    calories: 540,
    protein_g: 19,
    carbs_g: 86,
    fat_g: 11,
    fiber_g: 14,
    source: "whatsapp_sim",
    insight: "Complementary legume-grain amino acids with 14g dietary fiber.",
    assumptions: "200g home-style rajma + 180g steamed basmati rice + kachumber.",
    imageUrl: "/media/foods/rajma-chawal.webp",
    items: [
      { name: "Rajma Masala", serving: "200g bowl", calories: 295, protein_g: 14, carbs_g: 42, fat_g: 9.5 },
      { name: "Steamed Basmati Rice", serving: "180g", calories: 225, protein_g: 4.5, carbs_g: 40, fat_g: 1 },
      { name: "Cucumber Tomato Salad", serving: "90g", calories: 20, protein_g: 0.5, carbs_g: 4, fat_g: 0.5 },
    ],
  },
  {
    id: "NC-08",
    title: "High-Protein Lunch — Salmon & Edamame Bowl",
    category: "Lunch",
    dietaryTags: ["High-Protein", "Omega-3"],
    meal_type: "lunch",
    complexity: "Targeted",
    description: "160g wild salmon, brown rice, edamame, cucumber, sesame dressing.",
    calories: 630,
    protein_g: 48,
    carbs_g: 52,
    fat_g: 24,
    fiber_g: 7,
    source: "manual",
    insight: "Rich in marine omega-3 fats and 48g complete protein.",
    assumptions: "160g salmon, 150g brown rice, 70g shelled edamame.",
    imageUrl: "/media/foods/salmon-bowl.webp",
    items: [
      { name: "Roasted Salmon Fillet", serving: "160g", calories: 310, protein_g: 39, carbs_g: 0, fat_g: 15 },
      { name: "Brown Rice & Edamame", serving: "220g", calories: 320, protein_g: 9, carbs_g: 52, fat_g: 9 },
    ],
  },
  {
    id: "NC-09",
    title: "Light Lunch — Mediterranean Chickpea Bowl",
    category: "Lunch",
    dietaryTags: ["Vegan", "High-Fiber"],
    meal_type: "lunch",
    complexity: "Targeted",
    description: "120g chickpeas, cherry tomatoes, cucumber, hummus, lemon vinaigrette.",
    calories: 330,
    protein_g: 13,
    carbs_g: 42,
    fat_g: 12,
    fiber_g: 10,
    source: "manual",
    insight: "High-volume, fiber-rich plant meal with bright Mediterranean fats.",
    assumptions: "120g boiled chickpeas + 30g hummus + 150g fresh vegetables.",
    imageUrl: "/media/foods/chickpea-bowl.webp",
    items: [
      { name: "Chickpeas & Hummus", serving: "150g", calories: 255, protein_g: 11, carbs_g: 34, fat_g: 8 },
      { name: "Crisp Vegetables & Dressing", serving: "150g", calories: 75, protein_g: 2, carbs_g: 8, fat_g: 4 },
    ],
  },
  {
    id: "NC-10",
    title: "Balanced Indian Thali — Dal, Sabzi, Rice & 2 Rotis",
    category: "Lunch",
    dietaryTags: ["Indian", "Balanced", "Vegetarian"],
    meal_type: "lunch",
    complexity: "Standard",
    description: "2 whole-wheat phulkas, yellow dal tadka, vegetable sabzi, and rice.",
    calories: 590,
    protein_g: 22,
    carbs_g: 84,
    fat_g: 17,
    fiber_g: 12,
    source: "whatsapp_sim",
    insight: "Classic Indian plate balancing grains, lentils, and cooked greens.",
    assumptions: "2 chapatis (80g), 180g dal, 120g rice, 120g sabzi with ~2 tsp oil.",
    imageUrl: "/media/foods/dal-rice.webp",
    items: [
      { name: "Yellow Dal Tadka", serving: "180g bowl", calories: 195, protein_g: 10, carbs_g: 27, fat_g: 5 },
      { name: "Whole-Wheat Rotis", serving: "2 pieces (80g)", calories: 210, protein_g: 7, carbs_g: 42, fat_g: 1.6 },
      { name: "Steamed Rice & Veg Sabzi", serving: "220g", calories: 185, protein_g: 5, carbs_g: 15, fat_g: 10.4 },
    ],
  },
  {
    id: "NC-11",
    title: "Balanced Dinner — Idli, Sambar & Roasted Veg",
    category: "Dinner",
    dietaryTags: ["Vegetarian", "Indian", "Light"],
    meal_type: "dinner",
    complexity: "Standard",
    description: "3 steamed rice-lentil idlis with vegetable sambar and mint chutney.",
    calories: 410,
    protein_g: 14,
    carbs_g: 74,
    fat_g: 6,
    fiber_g: 8,
    source: "manual",
    insight: "Gentle evening digestion with fermented carbohydrates and lentils.",
    assumptions: "3 medium idlis (150g) + 200ml sambar.",
    imageUrl: "/media/foods/idli-sambar.webp",
    items: [
      { name: "Steamed Idlis", serving: "3 pieces (150g)", calories: 235, protein_g: 6.5, carbs_g: 48, fat_g: 1.5 },
      { name: "Vegetable Sambar & Chutney", serving: "220g", calories: 175, protein_g: 7.5, carbs_g: 26, fat_g: 4.5 },
    ],
  },
  {
    id: "NC-12",
    title: "High-Protein Dinner — Herb Chicken & Veggie Bowl",
    category: "Dinner",
    dietaryTags: ["High-Protein", "Low-Carb"],
    meal_type: "dinner",
    complexity: "Targeted",
    description: "180g herb-seared poultry, bell peppers, greens, and roasted veg.",
    calories: 440,
    protein_g: 46,
    carbs_g: 22,
    fat_g: 16,
    fiber_g: 6,
    source: "manual",
    insight: "Protein-forward evening recovery meal with colorful micronutrients.",
    assumptions: "180g lean poultry + 200g sautéed mixed vegetables.",
    imageUrl: "/media/foods/grilled-chicken.webp",
    items: [
      { name: "Herb-Grilled Poultry", serving: "180g", calories: 295, protein_g: 42, carbs_g: 0, fat_g: 11 },
      { name: "Roasted Greens & Peppers", serving: "200g", calories: 145, protein_g: 4, carbs_g: 22, fat_g: 5 },
    ],
  },
  {
    id: "NC-13",
    title: "Vegetarian Dinner — Paneer Curry & Millet Roti",
    category: "Dinner",
    dietaryTags: ["Vegetarian", "Indian"],
    meal_type: "dinner",
    complexity: "Standard",
    description: "Spiced cottage cheese curry (180g) with 2 rotis.",
    calories: 510,
    protein_g: 24,
    carbs_g: 48,
    fat_g: 24,
    fiber_g: 8,
    source: "whatsapp_sim",
    insight: "Slow-digesting casein protein alongside whole-grain rotis.",
    assumptions: "100g paneer in tomato-spinach gravy + 2 rotis (80g).",
    imageUrl: "/media/foods/paneer-curry.webp",
    items: [
      { name: "Paneer Curry", serving: "180g bowl", calories: 300, protein_g: 17, carbs_g: 10, fat_g: 21 },
      { name: "Whole-Grain Rotis", serving: "2 pieces (80g)", calories: 210, protein_g: 7, carbs_g: 38, fat_g: 3 },
    ],
  },
  {
    id: "NC-14",
    title: "Vegan Dinner — Lentil & Roasted Veggie Bowl",
    category: "Dinner",
    dietaryTags: ["Vegan", "High-Fiber"],
    meal_type: "dinner",
    complexity: "Standard",
    description: "Spiced lentils with roasted cauliflower, greens, and brown rice.",
    calories: 495,
    protein_g: 21,
    carbs_g: 68,
    fat_g: 14,
    fiber_g: 13,
    source: "manual",
    insight: "13g plant fiber supporting evening satiety and gut diversity.",
    assumptions: "180g cooked lentils + 140g brown rice + 150g roasted veg.",
    imageUrl: "/media/foods/veggie-bowl.webp",
    items: [
      { name: "Lentils & Brown Rice", serving: "260g", calories: 365, protein_g: 16, carbs_g: 56, fat_g: 8 },
      { name: "Roasted Seasonal Vegetables", serving: "150g", calories: 130, protein_g: 5, carbs_g: 12, fat_g: 6 },
    ],
  },
  {
    id: "NC-15",
    title: "Post-Workout Meal — Berry Smoothie & Oats Bowl",
    category: "Workout",
    dietaryTags: ["Training", "High-Protein"],
    meal_type: "snack",
    complexity: "Targeted",
    description: "1 scoop whey isolate blended with berries, banana, and 40g oats.",
    calories: 385,
    protein_g: 31,
    carbs_g: 54,
    fat_g: 5,
    fiber_g: 6,
    source: "manual",
    insight: "Fast glycogen replenishment paired with 31g complete protein.",
    assumptions: "30g whey + 100g berries + 1 banana + 40g rolled oats.",
    imageUrl: "/media/foods/smoothie-bowl.webp",
    items: [
      { name: "Whey & Berry Smoothie Base", serving: "300ml", calories: 235, protein_g: 26, carbs_g: 28, fat_g: 2.5 },
      { name: "Oats & Chia Topping", serving: "45g", calories: 150, protein_g: 5, carbs_g: 26, fat_g: 2.5 },
    ],
  },
  {
    id: "NC-16",
    title: "Pre-Workout Snack — Banana & Peanut Butter",
    category: "Workout",
    dietaryTags: ["Training", "Vegan"],
    meal_type: "snack",
    complexity: "Standard",
    description: "1 medium banana with 1 tbsp natural peanut butter.",
    calories: 220,
    protein_g: 6,
    carbs_g: 31,
    fat_g: 9,
    fiber_g: 4,
    source: "manual",
    insight: "Accessible pre-session carbohydrates ~45 minutes before training.",
    assumptions: "118g banana + 16g unsweetened peanut butter.",
    imageUrl: "/media/foods/banana.webp",
    items: [
      { name: "Banana & Berries", serving: "130g", calories: 126, protein_g: 2, carbs_g: 28, fat_g: 1 },
      { name: "Natural Peanut Butter", serving: "1 tbsp (16g)", calories: 94, protein_g: 4, carbs_g: 3, fat_g: 8 },
    ],
  },
  {
    id: "NC-17",
    title: "Fruit Snack — Mixed Berries & Apple",
    category: "Snack",
    dietaryTags: ["Vegan", "Light"],
    meal_type: "snack",
    complexity: "Standard",
    description: "1 crisp medium apple with 100g blueberries and raspberries.",
    calories: 145,
    protein_g: 2,
    carbs_g: 36,
    fat_g: 1,
    fiber_g: 7,
    source: "whatsapp_sim",
    insight: "Polyphenol-rich, hydrating snack with 7g natural fiber.",
    assumptions: "182g apple + 100g fresh berries.",
    imageUrl: "/media/foods/apple.webp",
    items: [
      { name: "Fresh Apple & Berries", serving: "282g", calories: 145, protein_g: 2, carbs_g: 36, fat_g: 1 },
    ],
  },
  {
    id: "NC-18",
    title: "Dairy Snack — Greek Yogurt & Berries",
    category: "Snack",
    dietaryTags: ["Vegetarian", "High-Protein"],
    meal_type: "snack",
    complexity: "Standard",
    description: "170g 0% Greek yogurt topped with blackberries and raspberries.",
    calories: 210,
    protein_g: 19,
    carbs_g: 15,
    fat_g: 8,
    fiber_g: 4,
    source: "manual",
    insight: "Convenient 19g protein afternoon bridge between lunch and dinner.",
    assumptions: "170g 0% Greek yogurt + 70g berries + 10g walnuts.",
    imageUrl: "/media/foods/yogurt-berries.webp",
    items: [
      { name: "0% Greek Yogurt", serving: "170g cup", calories: 100, protein_g: 17, carbs_g: 6, fat_g: 0.5 },
      { name: "Berries & Crushed Walnuts", serving: "80g", calories: 110, protein_g: 2, carbs_g: 9, fat_g: 7.5 },
    ],
  },
  {
    id: "NC-19",
    title: "Crunch Snack — Roasted Almonds & Green Tea",
    category: "Snack",
    dietaryTags: ["Vegan", "Indian"],
    meal_type: "snack",
    complexity: "Standard",
    description: "28g dry-roasted almonds paired with freshly brewed green tea.",
    calories: 170,
    protein_g: 6,
    carbs_g: 7,
    fat_g: 14,
    fiber_g: 4,
    source: "whatsapp_sim",
    insight: "Vitamin E and monounsaturated fats without refined sugars.",
    assumptions: "28g dry-roasted almonds + 250ml unsweetened green tea.",
    imageUrl: "/media/foods/almonds-nuts.webp",
    items: [
      { name: "Roasted Almonds", serving: "28g", calories: 168, protein_g: 6, carbs_g: 6.5, fat_g: 14 },
      { name: "Green Tea", serving: "250ml", calories: 2, protein_g: 0, carbs_g: 0.5, fat_g: 0 },
    ],
  },
  {
    id: "NC-20",
    title: "Hydration Record — Green Tea & Electrolyte Water",
    category: "Hydration",
    dietaryTags: ["Hydration", "Zero-Sugar"],
    meal_type: "snack",
    complexity: "Standard",
    description: "750ml mineral water with electrolyte tab and green tea.",
    calories: 15,
    protein_g: 0,
    carbs_g: 3,
    fat_g: 0,
    fiber_g: 0,
    hydration_ml: 750,
    source: "whatsapp_sim",
    insight: "Supports fluid and sodium/potassium replacement on warm or active days.",
    assumptions: "1 sugar-free electrolyte tablet in 750ml water.",
    imageUrl: "/media/foods/green-tea.webp",
    items: [
      { name: "Electrolyte Mineral Water", serving: "750ml", calories: 15, protein_g: 0, carbs_g: 3, fat_g: 0 },
    ],
  },
  {
    id: "NC-21",
    title: "Endurance Carb Meal — Whole-Wheat Tomato Pasta",
    category: "Lunch",
    dietaryTags: ["Training", "Vegetarian"],
    meal_type: "lunch",
    complexity: "Targeted",
    description: "220g cooked whole-wheat pasta in fresh tomato basil sauce.",
    calories: 640,
    protein_g: 22,
    carbs_g: 114,
    fat_g: 10,
    fiber_g: 12,
    source: "manual",
    insight: "71% carbohydrate energy ratio suited for long endurance sessions.",
    assumptions: "220g cooked whole-wheat pasta + 150g tomato basil sauce + 15g parmesan.",
    imageUrl: "/media/foods/pasta-basil.webp",
    items: [
      { name: "Whole-Wheat Pasta", serving: "220g cooked", calories: 460, protein_g: 16, carbs_g: 96, fat_g: 3 },
      { name: "Tomato Basil Sauce & Cheese", serving: "165g", calories: 180, protein_g: 6, carbs_g: 18, fat_g: 7 },
    ],
  },
  {
    id: "NC-22",
    title: "Fat-Forward Dinner — Avocado & Salmon Salad",
    category: "Dinner",
    dietaryTags: ["High-Fat", "Omega-3"],
    meal_type: "dinner",
    complexity: "Targeted",
    description: "150g salmon, half avocado, olive oil greens, and seeds.",
    calories: 610,
    protein_g: 34,
    carbs_g: 12,
    fat_g: 48,
    fiber_g: 7,
    source: "manual",
    insight: "Lower-carbohydrate meal emphasizing unsaturated fats.",
    assumptions: "150g salmon + 75g avocado + 1 tbsp olive oil dressing.",
    imageUrl: "/media/foods/salmon-fillet.webp",
    items: [
      { name: "Salmon Fillet", serving: "150g", calories: 280, protein_g: 31, carbs_g: 0, fat_g: 17 },
      { name: "Avocado & Olive Oil Greens", serving: "180g", calories: 330, protein_g: 3, carbs_g: 12, fat_g: 31 },
    ],
  },
  {
    id: "NC-23",
    title: "Portion Scaling Case — 1.5x Indian Thali Plate",
    category: "Analysis",
    dietaryTags: ["Indian", "Portion Lab"],
    meal_type: "lunch",
    complexity: "Comparative",
    description: "Scaled 1.5x serving of rice, dal, curry, and 3 rotis for high-energy days.",
    calories: 765,
    protein_g: 32,
    carbs_g: 112,
    fat_g: 21,
    fiber_g: 14,
    source: "manual",
    insight: "Illustrates how adding 1 roti and half bowl dal shifts daily totals.",
    assumptions: "3 chapatis + 240g dal + 200g rice + sabzi.",
    imageUrl: "/media/foods/indian-thali.webp",
    items: [
      { name: "Whole-Wheat Rotis", serving: "3 pieces (120g)", calories: 315, protein_g: 10.5, carbs_g: 63, fat_g: 2.4 },
      { name: "Dal, Rice & Curry", serving: "440g", calories: 450, protein_g: 21.5, carbs_g: 49, fat_g: 18.6 },
    ],
  },
  {
    id: "NC-24",
    title: "Evening Wrap-Up — Paneer & Veg Composite",
    category: "Analysis",
    dietaryTags: ["Vegetarian", "Indian"],
    meal_type: "dinner",
    complexity: "Comparative",
    description: "Structured evening meal rounding out a 4-meal daily diary.",
    calories: 480,
    protein_g: 32,
    carbs_g: 48,
    fat_g: 16,
    fiber_g: 6,
    source: "whatsapp_sim",
    insight: "Demonstrates how evening protein choices balance carb-heavy lunches.",
    assumptions: "140g grilled paneer + 2 rotis + cucumber salad.",
    imageUrl: "/media/foods/paneer-curry.webp",
    items: [
      { name: "Grilled Paneer & Tomato Gravy", serving: "200g", calories: 310, protein_g: 25, carbs_g: 12, fat_g: 14 },
      { name: "2 Phulkas & Salad", serving: "140g", calories: 170, protein_g: 7, carbs_g: 36, fat_g: 2 },
    ],
  },
  {
    id: "NC-25",
    title: "7-Day Benchmark — Balanced Grain & Legume Bowl",
    category: "Analysis",
    dietaryTags: ["Balanced", "Benchmark"],
    meal_type: "lunch",
    complexity: "Comparative",
    description: "Reference midday meal used to compare 7-day rolling averages.",
    calories: 520,
    protein_g: 35,
    carbs_g: 55,
    fat_g: 17,
    fiber_g: 8,
    source: "manual",
    insight: "Provides a steady baseline for comparing day-to-day macro drift.",
    assumptions: "Quinoa, roasted tofu/paneer, chickpeas, and greens.",
    imageUrl: "/media/foods/veggie-bowl.webp",
    items: [
      { name: "Protein & Quinoa Bowl", serving: "360g", calories: 520, protein_g: 35, carbs_g: 55, fat_g: 17 },
    ],
  },
];

export const SAMPLE_SCAN_MEALS: SampleScanMeal[] = [
  {
    id: "sample-indian-thali",
    title: "Balanced Indian Home Thali",
    subtitle: "Dal tadka, steamed rice, paneer/bean curry, green sabzi, 2 rotis & salad",
    cuisine: "Indian",
    imageUrl: "/media/foods/dal-rice.webp",
    mealType: "lunch",
    hasAnnotatedRegions: true,
    note: "Pre-annotated sample meal with verified interactive regions. Hover or select any dish to inspect assumptions.",
    items: [
      {
        id: "thali-dal",
        name: "Yellow Dal Tarka",
        preparationMethod: "Simmered toor/moong lentils with tempered cumin",
        quantity: 1,
        unit: "bowl",
        estimatedWeightG: 160,
        baseWeightG: 160,
        baseCalories: 180,
        baseProteinG: 9.5,
        baseCarbsG: 26.0,
        baseFatG: 4.2,
        baseFiberG: 5.5,
        addedOilTsp: 0.5,
        source: "demo_fixture",
        referenceSource: "Sample Thali Annotated Fixture",
        assumptions: "1 medium katori (~160g) cooked dal; oil tempering adjustable below.",
        uncertaintyNote: "Thickness and ghee/oil tadka can vary +/- 45 kcal.",
        missingFields: ["Sodium (mg)", "Added sugar (g)"],
        subjectiveConfidenceLabel: "High visual clarity",
        region: { x: 22, y: 20, w: 19, h: 24 },
      },
      {
        id: "thali-sabzi",
        name: "Green Vegetable Sabzi",
        preparationMethod: "Pan-sautéed seasonal greens & beans",
        quantity: 1,
        unit: "katori",
        estimatedWeightG: 110,
        baseWeightG: 110,
        baseCalories: 95,
        baseProteinG: 3.2,
        baseCarbsG: 9.8,
        baseFatG: 4.5,
        baseFiberG: 3.6,
        addedOilTsp: 0,
        source: "demo_fixture",
        referenceSource: "Sample Thali Annotated Fixture",
        assumptions: "1 small bowl (~110g) sautéed dry vegetable.",
        uncertaintyNote: "Cooking oil absorption cannot be measured visually.",
        missingFields: ["Sodium (mg)"],
        subjectiveConfidenceLabel: "Moderate visual clarity",
        region: { x: 37, y: 4, w: 17, h: 22 },
      },
      {
        id: "thali-curry",
        name: "Rajma / Spiced Gravy",
        preparationMethod: "Tomato-onion spiced curry",
        quantity: 1,
        unit: "bowl",
        estimatedWeightG: 140,
        baseWeightG: 140,
        baseCalories: 175,
        baseProteinG: 8.5,
        baseCarbsG: 22.0,
        baseFatG: 5.5,
        baseFiberG: 5.2,
        addedOilTsp: 0,
        source: "demo_fixture",
        referenceSource: "Sample Thali Annotated Fixture",
        assumptions: "1 medium katori (~140g) home-style curry.",
        uncertaintyNote: "Cream, butter, or cashew base would increase fat content.",
        missingFields: ["Sodium (mg)"],
        subjectiveConfidenceLabel: "Moderate visual clarity",
        region: { x: 43, y: 29, w: 20, h: 28 },
      },
      {
        id: "thali-salad",
        name: "Kachumber Onion-Tomato Salad",
        preparationMethod: "Fresh raw chopped vegetables",
        quantity: 1,
        unit: "side",
        estimatedWeightG: 70,
        baseWeightG: 70,
        baseCalories: 18,
        baseProteinG: 0.7,
        baseCarbsG: 3.8,
        baseFatG: 0.2,
        baseFiberG: 1.2,
        addedOilTsp: 0,
        source: "demo_fixture",
        referenceSource: "USDA Fresh Tomato/Onion Reference",
        assumptions: "Raw chopped salad without oil dressing.",
        uncertaintyNote: "Minimal variance unless dressed with oil.",
        subjectiveConfidenceLabel: "High visual clarity",
        region: { x: 63, y: 23, w: 15, h: 20 },
      },
      {
        id: "thali-rice",
        name: "Steamed Basmati Rice",
        preparationMethod: "Boiled/steamed white rice",
        quantity: 1,
        unit: "cup",
        estimatedWeightG: 160,
        baseWeightG: 160,
        baseCalories: 205,
        baseProteinG: 4.3,
        baseCarbsG: 44.5,
        baseFatG: 0.4,
        baseFiberG: 0.6,
        addedOilTsp: 0,
        source: "demo_fixture",
        referenceSource: "USDA White Rice Cooked",
        assumptions: "1 packed katori/cup (~160g cooked weight).",
        uncertaintyNote: "Bowl depth affects rice weight by +/- 30g.",
        subjectiveConfidenceLabel: "High visual clarity",
        region: { x: 19, y: 48, w: 31, h: 42 },
      },
      {
        id: "thali-roti",
        name: "Whole-Wheat Chapatis (2 pcs)",
        preparationMethod: "Dry griddle-roasted whole-wheat flatbread",
        quantity: 2,
        unit: "pieces",
        estimatedWeightG: 80,
        baseWeightG: 80,
        baseCalories: 210,
        baseProteinG: 7.0,
        baseCarbsG: 42.0,
        baseFatG: 1.6,
        baseFiberG: 5.6,
        addedOilTsp: 0,
        source: "demo_fixture",
        referenceSource: "Indian Whole-Wheat Chapati Reference",
        assumptions: "2 medium phulkas (~40g each) without ghee spread.",
        uncertaintyNote: "Add +0.5 to 1 tsp ghee/oil below if brushed.",
        subjectiveConfidenceLabel: "High visual clarity",
        region: { x: 41, y: 55, w: 45, h: 42 },
      },
    ],
  },
  {
    id: "sample-masala-dosa",
    title: "Crispy Masala Dosa & Sambar",
    subtitle: "Fermented crepe, spiced potato filling, sambar, and coconut chutneys",
    cuisine: "South Indian",
    imageUrl: "/media/foods/masala-dosa.webp",
    mealType: "breakfast",
    hasAnnotatedRegions: true,
    note: "Pre-annotated South Indian breakfast sample. Tap regions on the plate or adjust oil & portion sizes.",
    items: [
      {
        id: "dosa-crepe",
        name: "Crispy Dosa Crepe",
        preparationMethod: "Griddle-cooked fermented rice & urad dal batter",
        quantity: 1,
        unit: "crepe",
        estimatedWeightG: 130,
        baseWeightG: 130,
        baseCalories: 225,
        baseProteinG: 5.5,
        baseCarbsG: 39.0,
        baseFatG: 5.0,
        baseFiberG: 1.8,
        addedOilTsp: 0.5,
        source: "demo_fixture",
        referenceSource: "South Indian Dosa Reference",
        assumptions: "1 large crisp dosa with light griddle oil.",
        uncertaintyNote: "Restaurant dosas often use extra ghee/oil for crispness.",
        subjectiveConfidenceLabel: "High visual clarity",
        region: { x: 5, y: 10, w: 85, h: 42 },
      },
      {
        id: "dosa-potato",
        name: "Potato Masala Filling",
        preparationMethod: "Tempered boiled potato with turmeric & mustard seeds",
        quantity: 1,
        unit: "bowl",
        estimatedWeightG: 90,
        baseWeightG: 90,
        baseCalories: 115,
        baseProteinG: 2.2,
        baseCarbsG: 19.5,
        baseFatG: 3.2,
        baseFiberG: 2.0,
        addedOilTsp: 0,
        source: "demo_fixture",
        referenceSource: "Sample Fixture",
        assumptions: "~90g spiced potato mash.",
        uncertaintyNote: "Portion inside rolled dosa may vary.",
        subjectiveConfidenceLabel: "High visual clarity",
        region: { x: 31, y: 46, w: 19, h: 26 },
      },
      {
        id: "dosa-sambar",
        name: "Toor Dal Sambar",
        preparationMethod: "Lentil & tamarind vegetable stew",
        quantity: 1,
        unit: "bowl",
        estimatedWeightG: 160,
        baseWeightG: 160,
        baseCalories: 92,
        baseProteinG: 4.8,
        baseCarbsG: 15.5,
        baseFatG: 1.5,
        baseFiberG: 3.8,
        addedOilTsp: 0,
        source: "demo_fixture",
        referenceSource: "Sample Fixture",
        assumptions: "160ml medium bowl.",
        uncertaintyNote: "Dal thickness affects protein and calorie density.",
        subjectiveConfidenceLabel: "High visual clarity",
        region: { x: 48, y: 42, w: 20, h: 25 },
      },
      {
        id: "dosa-chutney",
        name: "Coconut & Mint Chutneys",
        preparationMethod: "Ground fresh coconut & herbs",
        quantity: 2,
        unit: "katoris",
        estimatedWeightG: 50,
        baseWeightG: 50,
        baseCalories: 85,
        baseProteinG: 1.4,
        baseCarbsG: 4.5,
        baseFatG: 7.2,
        baseFiberG: 1.6,
        addedOilTsp: 0,
        source: "demo_fixture",
        referenceSource: "Sample Fixture",
        assumptions: "Combined 50g coconut & herb chutney servings.",
        uncertaintyNote: "Coconut ratio drives saturated fat & calorie variance.",
        subjectiveConfidenceLabel: "Moderate visual clarity",
        region: { x: 42, y: 68, w: 32, h: 26 },
      },
    ],
  },
  {
    id: "sample-salmon-bowl",
    title: "Salmon, Brown Rice & Edamame Bowl",
    subtitle: "Seared salmon fillet with seasoned brown rice, greens, and sesame",
    cuisine: "International",
    imageUrl: "/media/foods/salmon-bowl.webp",
    mealType: "lunch",
    hasAnnotatedRegions: true,
    note: "Pre-annotated protein bowl sample.",
    items: [
      {
        id: "bowl-salmon",
        name: "Seared Salmon Fillet",
        preparationMethod: "Pan-seared sliced salmon",
        quantity: 1,
        unit: "fillet",
        estimatedWeightG: 150,
        baseWeightG: 150,
        baseCalories: 280,
        baseProteinG: 35.0,
        baseCarbsG: 0,
        baseFatG: 15.0,
        baseFiberG: 0,
        addedOilTsp: 0,
        source: "demo_fixture",
        referenceSource: "USDA Atlantic Salmon",
        assumptions: "150g cooked salmon portion.",
        uncertaintyNote: "Farmed vs wild cuts differ in fat percentage.",
        subjectiveConfidenceLabel: "High visual clarity",
        region: { x: 42, y: 42, w: 26, h: 26 },
      },
      {
        id: "bowl-base",
        name: "Brown Rice, Seeds & Greens Base",
        preparationMethod: "Steamed rice with pumpkin seeds & pickled veggies",
        quantity: 1,
        unit: "bowl",
        estimatedWeightG: 210,
        baseWeightG: 210,
        baseCalories: 265,
        baseProteinG: 8.5,
        baseCarbsG: 46.0,
        baseFatG: 5.5,
        baseFiberG: 4.5,
        addedOilTsp: 0.5,
        source: "demo_fixture",
        referenceSource: "USDA Brown Rice & Seed Mix",
        assumptions: "180g rice + 30g toppings.",
        uncertaintyNote: "Glaze or sesame oil dressing adds ~40–80 kcal.",
        subjectiveConfidenceLabel: "Moderate visual clarity",
        region: { x: 20, y: 40, w: 26, h: 30 },
      },
    ],
  },
  {
    id: "sample-chicken-salad",
    title: "Grilled Chicken & Avocado Salad",
    subtitle: "Sliced grilled chicken over leafy greens, avocado, and cherry tomatoes",
    cuisine: "International",
    imageUrl: "/media/foods/chicken-salad.webp",
    mealType: "dinner",
    hasAnnotatedRegions: true,
    note: "Pre-annotated salad plate sample.",
    items: [
      {
        id: "salad-chicken",
        name: "Grilled Chicken Breast Strips",
        preparationMethod: "Char-grilled skinless breast",
        quantity: 1,
        unit: "serving",
        estimatedWeightG: 150,
        baseWeightG: 150,
        baseCalories: 248,
        baseProteinG: 46.5,
        baseCarbsG: 0,
        baseFatG: 5.4,
        baseFiberG: 0,
        addedOilTsp: 0,
        source: "demo_fixture",
        referenceSource: "USDA Chicken Breast",
        assumptions: "150g cooked weight.",
        uncertaintyNote: "Creamy dressing drizzle estimated separately.",
        subjectiveConfidenceLabel: "High visual clarity",
        region: { x: 34, y: 34, w: 34, h: 32 },
      },
      {
        id: "salad-greens",
        name: "Avocado, Tomatoes & Greens",
        preparationMethod: "Fresh mixed salad with light dressing",
        quantity: 1,
        unit: "bowl",
        estimatedWeightG: 180,
        baseWeightG: 180,
        baseCalories: 175,
        baseProteinG: 3.0,
        baseCarbsG: 12.0,
        baseFatG: 13.5,
        baseFiberG: 6.2,
        addedOilTsp: 0.5,
        source: "demo_fixture",
        referenceSource: "USDA Avocado & Salad Mix",
        assumptions: "Includes ~0.5 avocado and 2 tsp creamy dressing.",
        uncertaintyNote: "Salad dressing quantity is the main source of calorie variance.",
        subjectiveConfidenceLabel: "Moderate visual clarity",
        region: { x: 18, y: 26, w: 64, h: 52 },
      },
    ],
  },
  {
    id: "sample-kanda-poha",
    title: "Kanda Poha & Roasted Peanuts",
    subtitle: "Tempered flattened rice with onions, curry leaves, turmeric & peanuts",
    cuisine: "Indian",
    imageUrl: "/media/foods/poha-breakfast.webp",
    mealType: "breakfast",
    hasAnnotatedRegions: true,
    note: "Pre-annotated home Indian breakfast fixture. Adjust peanut & oil assumptions below.",
    items: [
      {
        id: "poha-flakes",
        name: "Cooked Kanda Poha",
        preparationMethod: "Steamed flattened rice tempered with onion & spices",
        quantity: 1,
        unit: "bowl",
        estimatedWeightG: 200,
        baseWeightG: 200,
        baseCalories: 245,
        baseProteinG: 5.2,
        baseCarbsG: 46.0,
        baseFatG: 4.5,
        baseFiberG: 3.0,
        addedOilTsp: 0.5,
        source: "demo_fixture",
        referenceSource: "Indian Flattened Rice Breakfast Reference",
        assumptions: "200g home-style onion poha with light tempering.",
        uncertaintyNote: "Cooking oil during tadka adds ~40 kcal per tsp.",
        subjectiveConfidenceLabel: "High visual clarity",
        region: { x: 24, y: 34, w: 58, h: 46 },
      },
      {
        id: "poha-peanuts",
        name: "Roasted Peanuts Garnish",
        preparationMethod: "Oil-roasted split peanuts",
        quantity: 1,
        unit: "tbsp",
        estimatedWeightG: 18,
        baseWeightG: 18,
        baseCalories: 105,
        baseProteinG: 4.5,
        baseCarbsG: 3.1,
        baseFatG: 8.8,
        baseFiberG: 1.5,
        addedOilTsp: 0,
        source: "demo_fixture",
        referenceSource: "USDA Peanuts, Roasted",
        assumptions: "~1 heaped tablespoon roasted peanuts (~18g).",
        uncertaintyNote: "Peanut quantity is a high-density calorie lever.",
        subjectiveConfidenceLabel: "Moderate visual clarity",
        region: { x: 46, y: 44, w: 28, h: 26 },
      },
    ],
  },
  {
    id: "sample-breakfast-eggs",
    title: "Sunny-Side Egg on Avocado Toast",
    subtitle: "Pan-cooked whole egg layered over mashed avocado & whole-grain toast",
    cuisine: "International",
    imageUrl: "/media/foods/eggs-toast.webp",
    mealType: "breakfast",
    hasAnnotatedRegions: true,
    note: "Pre-annotated morning toast fixture. Adjust bread slice or cooking butter/oil assumptions.",
    items: [
      {
        id: "toast-egg",
        name: "Pan-Cooked Whole Egg",
        preparationMethod: "Single fried egg cooked sunny-side up",
        quantity: 1,
        unit: "egg",
        estimatedWeightG: 50,
        baseWeightG: 50,
        baseCalories: 88,
        baseProteinG: 6.3,
        baseCarbsG: 0.5,
        baseFatG: 6.8,
        baseFiberG: 0,
        addedOilTsp: 0.5,
        source: "demo_fixture",
        referenceSource: "USDA Whole Egg",
        assumptions: "1 large egg cooked with ~0.5 tsp butter/oil.",
        uncertaintyNote: "Cooking fat beneath the white affects lipid total.",
        subjectiveConfidenceLabel: "High visual clarity",
        region: { x: 35, y: 24, w: 32, h: 34 },
      },
      {
        id: "toast-avo-bread",
        name: "Avocado Spread & Whole-Grain Bread",
        preparationMethod: "Toasted slice topped with mashed avocado",
        quantity: 1,
        unit: "slice",
        estimatedWeightG: 95,
        baseWeightG: 95,
        baseCalories: 195,
        baseProteinG: 5.5,
        baseCarbsG: 20.5,
        baseFatG: 10.2,
        baseFiberG: 6.0,
        addedOilTsp: 0,
        source: "demo_fixture",
        referenceSource: "USDA Whole-Wheat Toast + Avocado",
        assumptions: "1 thick slice (~45g) + ~50g mashed avocado.",
        uncertaintyNote: "Bread density and avocado thickness can shift totals by +/- 35 kcal.",
        subjectiveConfidenceLabel: "High visual clarity",
        region: { x: 28, y: 46, w: 46, h: 38 },
      },
    ],
  },
];

export interface DemoMealEntry {
  id: string;
  dayKey: string; // YYYY-MM-DD
  meal_name: string;
  meal_type: "breakfast" | "lunch" | "dinner" | "snack";
  timestamp: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number | null;
  source: "manual" | "whatsapp_sim" | "vision" | "meal_lab";
  provenance?: "demo_fixture" | "user_entered" | "ai_estimate" | "database";
  scenarioId?: string;
  imageUrl?: string;
  notes?: string;
}

export interface WeightLogEntry {
  id: string;
  dayKey: string;
  weightKg: number;
  note?: string;
  isSynthetic?: boolean;
}

export function getImageForMeal(name: string, mealType: string): string {
  const q = name.toLowerCase();
  if (q.includes("poha")) return "/media/foods/poha-breakfast.webp";
  if (q.includes("upma")) return "/media/foods/upma-bowl.webp";
  if (q.includes("dhokla")) return "/media/foods/dhokla-platter.webp";
  if (q.includes("khichdi")) return "/media/foods/khichdi-bowl.webp";
  if (q.includes("sprout")) return "/media/foods/sprouts-bowl.webp";
  if (q.includes("dosa")) return "/media/foods/masala-dosa.webp";
  if (q.includes("idli") || q.includes("sambar")) return "/media/foods/idli-sambar.webp";
  if (q.includes("rajma")) return "/media/foods/rajma-chawal.webp";
  if (q.includes("palak") || q.includes("spinach")) return "/media/foods/spinach-sabzi.webp";
  if (q.includes("paneer") && q.includes("curry")) return "/media/foods/paneer-curry.webp";
  if (q.includes("paneer")) return "/media/foods/paneer-cubes.webp";
  if (q.includes("thali")) return "/media/foods/indian-thali.webp";
  if (q.includes("paratha")) return "/media/foods/paratha-plate.webp";
  if (q.includes("curd") || q.includes("dahi")) return "/media/foods/curd-dahi.webp";
  if (q.includes("moong dal") || q.includes("tadka")) return "/media/foods/moong-dal.webp";
  if (q.includes("roti") || q.includes("chapati")) return "/media/foods/chapati-roti.webp";
  if (q.includes("basmati") || q.includes("white rice")) return "/media/foods/basmati-rice.webp";
  if (q.includes("brown rice")) return "/media/foods/brown-rice.webp";
  if (q.includes("dal") || q.includes("rice")) return "/media/foods/dal-rice.webp";
  if (q.includes("oatmeal") && q.includes("berr")) return "/media/foods/oatmeal-berries.webp";
  if (q.includes("oat")) return "/media/foods/rolled-oats.webp";
  if (q.includes("egg white")) return "/media/foods/egg-whites.webp";
  if (q.includes("boiled egg")) return "/media/foods/boiled-eggs.webp";
  if (q.includes("omelette") || q.includes("egg")) return "/media/foods/eggs-toast.webp";
  if (q.includes("tofu")) return "/media/foods/tofu-cubes.webp";
  if (q.includes("avocado") && q.includes("toast")) return "/media/foods/avocado-eggs.webp";
  if (q.includes("avocado")) return "/media/foods/avocado.webp";
  if (q.includes("salmon") && q.includes("bowl")) return "/media/foods/salmon-bowl.webp";
  if (q.includes("salmon")) return "/media/foods/salmon-fillet.webp";
  if (q.includes("chicken") && q.includes("salad")) return "/media/foods/chicken-salad.webp";
  if (q.includes("chicken") || q.includes("turkey") || q.includes("cod"))
    return "/media/foods/grilled-chicken.webp";
  if (q.includes("quinoa")) return "/media/foods/cooked-quinoa.webp";
  if (q.includes("pasta")) return "/media/foods/pasta-basil.webp";
  if (q.includes("chickpea")) return "/media/foods/chickpea-bowl.webp";
  if (q.includes("yogurt")) return "/media/foods/greek-yogurt.webp";
  if (q.includes("whey") || q.includes("protein")) return "/media/foods/whey-protein.webp";
  if (q.includes("smoothie") || q.includes("shake")) return "/media/foods/smoothie-bowl.webp";
  if (q.includes("peanut butter")) return "/media/foods/peanut-butter.webp";
  if (q.includes("almond") || q.includes("makhana")) return "/media/foods/almonds-nuts.webp";
  if (q.includes("apple")) return "/media/foods/apple.webp";
  if (q.includes("banana")) return "/media/foods/banana.webp";
  if (q.includes("blueberr")) return "/media/foods/blueberries.webp";
  if (q.includes("fruit") || q.includes("berr")) return "/media/foods/fruit-bowl.webp";
  if (q.includes("broccoli")) return "/media/foods/broccoli.webp";
  if (q.includes("sweet potato")) return "/media/foods/sweet-potato.webp";
  if (q.includes("coffee")) return "/media/foods/black-coffee.webp";
  if (q.includes("water") || q.includes("tea") || q.includes("electrolyte"))
    return "/media/foods/green-tea.webp";
  if (mealType === "breakfast") return "/media/foods/rolled-oats.webp";
  if (mealType === "dinner") return "/media/foods/veggie-bowl.webp";
  if (mealType === "snack") return "/media/foods/greek-yogurt.webp";
  return "/media/foods/dal-rice.webp";
}

export function build30DayMealHistory(referenceDate = new Date()): DemoMealEntry[] {
  const entries: DemoMealEntry[] = [];
  const breakfasts = NUTRITION_SCENARIOS.filter((s) => s.meal_type === "breakfast");
  const lunches = NUTRITION_SCENARIOS.filter((s) => s.meal_type === "lunch");
  const dinners = NUTRITION_SCENARIOS.filter((s) => s.meal_type === "dinner");
  const snacks = NUTRITION_SCENARIOS.filter((s) => s.meal_type === "snack");

  for (let offset = 0; offset < 30; offset++) {
    const d = new Date(referenceDate);
    d.setDate(referenceDate.getDate() - offset);
    const dayKey = d.toISOString().slice(0, 10);

    const dayMeals: Array<[NutritionScenario, number]> = [
      [breakfasts[offset % breakfasts.length], 8],
      [lunches[offset % lunches.length], 13],
      [snacks[offset % snacks.length], 16],
      [dinners[offset % dinners.length], 20],
    ];

    dayMeals.forEach(([sc, hour], slotIdx) => {
      const ts = new Date(d);
      ts.setHours(hour, 15 * (slotIdx + 1), 0, 0);
      entries.push({
        id: `sim-${dayKey}-${slotIdx}`,
        dayKey,
        meal_name: sc.title,
        meal_type: sc.meal_type,
        timestamp: ts.toISOString(),
        calories: sc.calories,
        protein: sc.protein_g,
        carbs: sc.carbs_g,
        fat: sc.fat_g,
        fiber: sc.fiber_g,
        source: sc.source,
        provenance: "demo_fixture",
        scenarioId: sc.id,
        imageUrl: sc.imageUrl,
      });
    });
  }
  return entries;
}

export function build30DayDemoWeights(referenceDate = new Date()): WeightLogEntry[] {
  const points: WeightLogEntry[] = [];
  const base = 75.4;
  for (let offset = 28; offset >= 0; offset -= 2) {
    const d = new Date(referenceDate);
    d.setDate(referenceDate.getDate() - offset);
    const dayKey = d.toISOString().slice(0, 10);
    const trend = base - ((28 - offset) / 28) * 1.1;
    const wave = Math.sin(offset * 0.7) * 0.18;
    points.push({
      id: `wt-${dayKey}`,
      dayKey,
      weightKg: Math.round((trend + wave) * 10) / 10,
      isSynthetic: true,
    });
  }
  return points;
}
