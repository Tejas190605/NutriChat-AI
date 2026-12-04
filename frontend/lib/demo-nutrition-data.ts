export interface NutritionFoodRef {
  id: string;
  name: string;
  category: string;
  serving: string;
  calories: number;
  protein_g: number;
  carbs_g: number;
  fat_g: number;
  fiber_g: number;
}

export interface NutritionScenario {
  id: string;
  title: string;
  category: "Breakfast" | "Lunch" | "Dinner" | "Snack" | "Workout" | "Hydration" | "Analysis";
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
}

export interface DemoNutritionProfile {
  id: string;
  name: string;
  goalLabel: string;
  calorieTarget: number;
  proteinTarget: number;
  carbsTarget: number;
  fatTarget: number;
}

export const NUTRITION_PROFILES: DemoNutritionProfile[] = [
  {
    id: "prof-balanced",
    name: "Aarav Verma (Synthetic)",
    goalLabel: "Balanced Maintenance (2,100 kcal)",
    calorieTarget: 2100,
    proteinTarget: 130,
    carbsTarget: 230,
    fatTarget: 68,
  },
  {
    id: "prof-muscle",
    name: "Meera Nair (Synthetic)",
    goalLabel: "High-Protein Strength (2,650 kcal)",
    calorieTarget: 2650,
    proteinTarget: 185,
    carbsTarget: 295,
    fatTarget: 78,
  },
  {
    id: "prof-cut",
    name: "Rohan Kulkarni (Synthetic)",
    goalLabel: "Calorie-Controlled Cut (1,750 kcal)",
    calorieTarget: 1750,
    proteinTarget: 140,
    carbsTarget: 165,
    fatTarget: 55,
  },
];

export const NUTRITION_SCENARIOS: NutritionScenario[] = [
  { id: "NC-01", title: "Balanced Breakfast — Oats, Chia & Eggs", category: "Breakfast", meal_type: "breakfast", complexity: "Standard", description: "Rolled oats with almond milk, 2 boiled eggs, and chia seeds.", calories: 430, protein_g: 22, carbs_g: 46, fat_g: 16, fiber_g: 8, source: "manual", insight: "Steady complex-carb & complete protein morning release." },
  { id: "NC-02", title: "High-Protein Breakfast — Egg White Omelette & Toast", category: "Breakfast", meal_type: "breakfast", complexity: "Targeted", description: "4 egg whites, 1 whole egg, spinach, and 2 slices whole-grain toast.", calories: 410, protein_g: 36, carbs_g: 32, fat_g: 12, fiber_g: 5, source: "whatsapp_sim", insight: "35% calories from protein for morning satiety." },
  { id: "NC-03", title: "Vegetarian Breakfast — Paneer Stuffed Paratha & Curd", category: "Breakfast", meal_type: "breakfast", complexity: "Standard", description: "Whole-wheat paneer paratha (120g) with low-fat plain yogurt.", calories: 490, protein_g: 20, carbs_g: 54, fat_g: 21, fiber_g: 6, source: "manual", insight: "Calcium- and protein-rich vegetarian start." },
  { id: "NC-04", title: "Vegan Breakfast — Tofu Scramble & Avocado Toast", category: "Breakfast", meal_type: "breakfast", complexity: "Targeted", description: "Spiced firm tofu (150g) with sourdough and mashed avocado.", calories: 445, protein_g: 24, carbs_g: 38, fat_g: 22, fiber_g: 9, source: "manual", insight: "Plant-based complete protein with monounsaturated fats." },
  { id: "NC-05", title: "Indian Breakfast — Moong Dal Chilla & Mint Chutney", category: "Breakfast", meal_type: "breakfast", complexity: "Standard", description: "2 savory yellow lentil pancakes with ginger, coriander, and chutney.", calories: 340, protein_g: 18, carbs_g: 44, fat_g: 9, fiber_g: 7, source: "whatsapp_sim", insight: "Low-glycemic Indian breakfast with 18g plant protein." },
  { id: "NC-06", title: "Balanced Lunch — Grilled Chicken, Quinoa & Greens", category: "Lunch", meal_type: "lunch", complexity: "Standard", description: "150g grilled chicken breast, 1 cup cooked quinoa, roasted broccoli.", calories: 560, protein_g: 46, carbs_g: 48, fat_g: 18, fiber_g: 8, source: "manual", insight: "Well-proportioned 33/34/29 macro split for afternoon focus." },
  { id: "NC-07", title: "Vegetarian Lunch — Rajma Chawal & Cucumber Salad", category: "Lunch", meal_type: "lunch", complexity: "Standard", description: "Red kidney bean curry with steamed basmati rice and kachumber.", calories: 540, protein_g: 19, carbs_g: 86, fat_g: 11, fiber_g: 14, source: "whatsapp_sim", insight: "Complementary legume-grain amino acid profile + high fiber." },
  { id: "NC-08", title: "High-Protein Lunch — Salmon Poke & Edamame Bowl", category: "Lunch", meal_type: "lunch", complexity: "Targeted", description: "160g wild salmon, brown rice, edamame, cucumber, sesame dressing.", calories: 630, protein_g: 48, carbs_g: 52, fat_g: 24, fiber_g: 7, source: "manual", insight: "Rich in omega-3 fatty acids and 48g lean protein." },
  { id: "NC-09", title: "Low-Calorie Lunch — Mediterranean Chickpea Salad", category: "Lunch", meal_type: "lunch", complexity: "Targeted", description: "120g chickpeas, cherry tomatoes, cucumber, olives, lemon vinaigrette.", calories: 330, protein_g: 13, carbs_g: 42, fat_g: 12, fiber_g: 10, source: "manual", insight: "High volume, 330 kcal cut-friendly midday option." },
  { id: "NC-10", title: "Mixed Meal — Tandoori Chicken, Dal & 2 Rotis", category: "Lunch", meal_type: "lunch", complexity: "Standard", description: "2 whole-wheat phulkas, yellow dal tadka, and 120g tandoori chicken.", calories: 590, protein_g: 39, carbs_g: 64, fat_g: 18, fiber_g: 9, source: "whatsapp_sim", insight: "Balanced traditional mixed meal within moderate calorie budget." },
  { id: "NC-11", title: "Balanced Dinner — Baked Cod, Sweet Potato & Asparagus", category: "Dinner", meal_type: "dinner", complexity: "Standard", description: "170g herb-baked cod fillet with roasted sweet potato and greens.", calories: 470, protein_g: 38, carbs_g: 46, fat_g: 12, fiber_g: 7, source: "manual", insight: "Light evening digestion with high lean protein." },
  { id: "NC-12", title: "High-Protein Dinner — Turkey Stir-Fry & Cauliflower Rice", category: "Dinner", meal_type: "dinner", complexity: "Targeted", description: "180g lean ground turkey, bell peppers, ginger soy glaze, riced cauliflower.", calories: 440, protein_g: 46, carbs_g: 22, fat_g: 16, fiber_g: 6, source: "manual", insight: "42% protein-dense evening recovery meal." },
  { id: "NC-13", title: "Vegetarian Dinner — Palak Paneer & Millet Roti", category: "Dinner", meal_type: "dinner", complexity: "Standard", description: "Spinach cottage cheese curry (180g) with 2 bajra rotis.", calories: 510, protein_g: 24, carbs_g: 48, fat_g: 24, fiber_g: 8, source: "whatsapp_sim", insight: "Iron- and calcium-rich vegetarian evening meal." },
  { id: "NC-14", title: "Vegan Dinner — Lentil Coconut Curry & Brown Rice", category: "Dinner", meal_type: "dinner", complexity: "Standard", description: "Red lentil stew with light coconut milk, spinach, and brown rice.", calories: 495, protein_g: 21, carbs_g: 68, fat_g: 14, fiber_g: 13, source: "manual", insight: "High-fiber plant dinner with 13g dietary fiber." },
  { id: "NC-15", title: "Post-Workout Meal — Whey Shake, Banana & Oats", category: "Workout", meal_type: "snack", complexity: "Targeted", description: "1 scoop whey isolate, 1 medium banana, 40g oats blended with water.", calories: 385, protein_g: 31, carbs_g: 54, fat_g: 5, fiber_g: 5, source: "manual", insight: "Fast glycogen replenishment + 31g leucine-rich protein." },
  { id: "NC-16", title: "Pre-Workout Snack — Peanut Butter Rice Cakes", category: "Workout", meal_type: "snack", complexity: "Standard", description: "2 brown rice cakes with 1 tbsp natural peanut butter and honey.", calories: 220, protein_g: 6, carbs_g: 28, fat_g: 9, fiber_g: 2, source: "manual", insight: "Quick-digesting pre-training energy ~45 mins prior." },
  { id: "NC-17", title: "Fruit Snack — Apple Slices & Mixed Berries", category: "Snack", meal_type: "snack", complexity: "Standard", description: "1 crisp medium apple with 100g blueberries and strawberries.", calories: 145, protein_g: 2, carbs_g: 36, fat_g: 1, fiber_g: 7, source: "whatsapp_sim", insight: "Micronutrient-dense, low-calorie antioxidant snack." },
  { id: "NC-18", title: "Dairy Snack — Greek Yogurt Parfait & Walnuts", category: "Snack", meal_type: "snack", complexity: "Standard", description: "170g 0% Greek yogurt topped with 15g chopped walnuts.", calories: 210, protein_g: 19, carbs_g: 9, fat_g: 11, fiber_g: 1, source: "manual", insight: "Casein + whey dairy protein paired with ALA omega-3s." },
  { id: "NC-19", title: "Protein-Rich Snack — Roasted Makhana & Almonds", category: "Snack", meal_type: "snack", complexity: "Standard", description: "35g dry-roasted foxnuts with 18g roasted almonds and chaat spice.", calories: 235, protein_g: 8, carbs_g: 24, fat_g: 12, fiber_g: 4, source: "whatsapp_sim", insight: "Crunchy micronutrient-rich afternoon office snack." },
  { id: "NC-20", title: "Hydration Record — Electrolyte & Water Intake (750ml)", category: "Hydration", meal_type: "snack", complexity: "Standard", description: "750ml mineral water with sugar-free sodium/potassium electrolyte tab.", calories: 15, protein_g: 0, carbs_g: 3, fat_g: 0, fiber_g: 0, hydration_ml: 750, source: "whatsapp_sim", insight: "Tracks fluid intake toward 3,000ml daily hydration goal." },
  { id: "NC-21", title: "High-Carbohydrate Meal — Marathon Carb-Load Pasta", category: "Lunch", meal_type: "lunch", complexity: "Targeted", description: "220g cooked whole-wheat penne in tomato basil sauce with light parmesan.", calories: 640, protein_g: 22, carbs_g: 114, fat_g: 10, fiber_g: 12, source: "manual", insight: "71% carbohydrate ratio tailored for endurance sessions." },
  { id: "NC-22", title: "High-Fat Meal — Avocado Salmon & Macadamia Salad", category: "Dinner", meal_type: "dinner", complexity: "Targeted", description: "150g salmon, half avocado, macadamia nuts, olive oil greens.", calories: 610, protein_g: 34, carbs_g: 12, fat_g: 48, fiber_g: 7, source: "manual", insight: "Ketogenic-style fat-forward macro distribution (71% fat)." },
  { id: "NC-23", title: "Portion-Size Adjustment — 1.5x Chicken Rice Bowl", category: "Analysis", meal_type: "lunch", complexity: "Comparative", description: "Scaled 1.5x serving of teriyaki chicken & jasmine rice bowl.", calories: 765, protein_g: 54, carbs_g: 87, fat_g: 21, fiber_g: 4, source: "manual", insight: "Demonstrates dynamic calorie & macro scaling with portion controls." },
  { id: "NC-24", title: "Multiple Meals Full-Day Log — 4-Meal Composite", category: "Analysis", meal_type: "dinner", complexity: "Comparative", description: "Evening wrap-up meal completing a 4-meal structured daily diary.", calories: 480, protein_g: 32, carbs_g: 48, fat_g: 16, fiber_g: 6, source: "whatsapp_sim", insight: "Completes full-day macro balance check against target." },
  { id: "NC-25", title: "Weekly Nutrition-Goal Comparison Benchmark", category: "Analysis", meal_type: "lunch", complexity: "Comparative", description: "Reference benchmark meal comparing 7-day average vs daily goal.", calories: 520, protein_g: 35, carbs_g: 55, fat_g: 17, fiber_g: 8, source: "manual", insight: "Highlights +/- calorie variance over a 7-day rolling window." },
];

const BASE_FOODS: Array<[string, string, string, number, number, number, number, number]> = [
  ["Rolled Oats", "Grains", "50g dry", 190, 6.5, 34, 3.5, 5.0],
  ["Whole Egg (Boiled)", "Proteins", "1 large (50g)", 72, 6.3, 0.4, 5.0, 0],
  ["Egg Whites", "Proteins", "100g", 52, 11.0, 0.7, 0.2, 0],
  ["Grilled Chicken Breast", "Proteins", "150g cooked", 248, 46.5, 0, 5.4, 0],
  ["Wild Atlantic Salmon", "Proteins", "150g cooked", 280, 38.0, 0, 13.0, 0],
  ["Paneer (Low-Fat)", "Dairy", "100g", 215, 19.0, 3.5, 14.0, 0],
  ["Greek Yogurt (0%)", "Dairy", "170g cup", 100, 17.0, 6.0, 0.5, 0],
  ["Firm Tofu", "Proteins", "150g", 135, 15.0, 3.0, 7.5, 1.5],
  ["Cooked Quinoa", "Grains", "1 cup (185g)", 222, 8.1, 39.4, 3.6, 5.2],
  ["Steamed Basmati Rice", "Grains", "1 cup (160g)", 205, 4.3, 44.5, 0.4, 0.6],
  ["Brown Rice (Cooked)", "Grains", "1 cup (195g)", 216, 5.0, 44.8, 1.8, 3.5],
  ["Whole Wheat Roti", "Grains", "1 medium (40g)", 105, 3.5, 21.0, 0.8, 2.8],
  ["Moong Dal (Cooked)", "Legumes", "1 cup (200g)", 212, 14.2, 38.6, 0.8, 15.0],
  ["Rajma (Kidney Beans)", "Legumes", "1 cup (180g)", 225, 15.0, 40.0, 0.9, 11.5],
  ["Chickpeas (Boiled)", "Legumes", "120g", 196, 10.6, 32.8, 3.1, 9.0],
  ["Whey Protein Isolate", "Supplements", "1 scoop (30g)", 115, 27.0, 1.5, 0.5, 0],
  ["Banana", "Fruits", "1 medium (118g)", 105, 1.3, 27.0, 0.4, 3.1],
  ["Apple", "Fruits", "1 medium (182g)", 95, 0.5, 25.0, 0.3, 4.4],
  ["Blueberries", "Fruits", "100g", 57, 0.7, 14.5, 0.3, 2.4],
  ["Avocado", "Fats", "0.5 fruit (75g)", 120, 1.5, 6.4, 11.0, 5.0],
  ["Almonds (Roasted)", "Nuts", "28g", 164, 6.0, 6.1, 14.2, 3.5],
  ["Peanut Butter (Natural)", "Nuts", "1 tbsp (16g)", 94, 4.0, 3.2, 8.0, 1.1],
  ["Steamed Broccoli", "Vegetables", "150g", 51, 3.7, 10.5, 0.6, 4.8],
  ["Spinach (Cooked)", "Vegetables", "150g", 35, 4.5, 5.6, 0.4, 3.6],
  ["Sweet Potato (Baked)", "Vegetables", "150g", 135, 3.0, 31.0, 0.2, 4.5],
];

// Generate 105 deterministic reference food items (25 core + 80 preparation/portion variants)
export const FOOD_REFERENCE_ITEMS: NutritionFoodRef[] = (() => {
  const list: NutritionFoodRef[] = [];
  const modifiers: Array<[string, number]> = [
    ["Standard Serving", 1.0],
    ["Half Portion", 0.5],
    ["Athlete Portion (1.5x)", 1.5],
    ["Double Portion (2x)", 2.0],
  ];
  let idx = 1;
  for (const [name, category, serving, cal, p, c, f, fib] of BASE_FOODS) {
    for (const [modLabel, mult] of modifiers) {
      list.push({
        id: `FD-${String(idx).padStart(3, "0")}`,
        name: mult === 1.0 ? name : `${name} — ${modLabel}`,
        category,
        serving: mult === 1.0 ? serving : `${mult}x (${serving})`,
        calories: Math.round(cal * mult),
        protein_g: Math.round(p * mult * 10) / 10,
        carbs_g: Math.round(c * mult * 10) / 10,
        fat_g: Math.round(f * mult * 10) / 10,
        fiber_g: Math.round(fib * mult * 10) / 10,
      });
      idx += 1;
    }
  }
  // Add 5 specialized hydration & beverage references -> 105 total items
  const extras: Array<[string, string, string, number, number, number, number, number]> = [
    ["Electrolyte Water", "Hydration", "750ml", 15, 0, 3, 0, 0],
    ["Unsweetened Almond Milk", "Dairy & Alt", "240ml", 30, 1.0, 1.0, 2.5, 0.5],
    ["Green Tea (Brewed)", "Beverages", "250ml", 2, 0, 0.4, 0, 0],
    ["Black Coffee (No Sugar)", "Beverages", "240ml", 5, 0.3, 0, 0, 0],
    ["Buttermilk (Chaas)", "Dairy & Alt", "250ml", 62, 3.5, 5.2, 2.8, 0],
  ];
  for (const [name, category, serving, cal, p, c, f, fib] of extras) {
    list.push({
      id: `FD-${String(idx).padStart(3, "0")}`,
      name,
      category,
      serving,
      calories: cal,
      protein_g: p,
      carbs_g: c,
      fat_g: f,
      fiber_g: fib,
    });
    idx += 1;
  }
  return list;
})();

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
  fiber: number;
  source: "manual" | "whatsapp_sim";
  scenarioId?: string;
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
        scenarioId: sc.id,
      });
    });
  }
  return entries;
}
