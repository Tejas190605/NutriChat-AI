# NutriChat AI — Nutrition Methodology

## 1. Calculation Architecture
All frontend nutrition math is centralized in `frontend/lib/nutrition-engine.ts` so Today, Meal Scanner, Portion Lab, Food Diary, Comparison, and Analytics share identical rounding and scaling rules.

- **Proportional Weight Scaling**: `ratio = estimatedWeightG / baseWeightG`.
- **Cooking Oil Adjustment**: Each teaspoon of added oil/ghee adds `40 kcal` and `4.5 g` fat (`OIL_KCAL_PER_TSP`, `OIL_FAT_G_PER_TSP`).
- **Calorie-Weighted Macro Distribution**: Protein (`4 kcal/g`), Carbohydrates (`4 kcal/g`), Dietary Fat (`9 kcal/g`).
- **Unavailable Nutrients**: Missing micronutrient or fiber fields remain `null` and render as `"Not estimated"` rather than coercing to `0`.

## 2. Data Provenance & Transparency
Every meal or food item tracks its provenance:
- `database`: Reference entry grounded in USDA FoodData Central or curated Indian home-style approximations.
- `ai_estimate`: Multimodal or text estimate returned by the backend Gemini nutrition engine.
- `user_entered`: Manually entered or edited by the user.
- `demo_fixture`: Pre-populated 30-day synthetic history or sample scan plate.

## 3. Food Catalog Structure
- **30 Unique Base Foods** (`BASE_FOOD_RECORDS`), covering Indian staples (rotis, basmati rice, moong dal, rajma, paneer, masala dosa, idli & sambar) and universal/international foods.
- **105 Portion Variants** (`FOOD_REFERENCE_ITEMS`, IDs `FD-001`–`FD-105`), preserved for backward compatibility and clearly distinguished from unique base foods.
- **Household Unit Conversion**: Only converts `piece`, `slice`, `cup`, `bowl`, or `ml` when explicit per-food weights or densities exist (`convertHouseholdUnitToGrams`); unsupported units return `null`.

## 4. Non-Clinical Boundaries
NutriChat AI is an informational self-tracking companion, not a clinical nutrition or diagnostic tool. It does not claim to measure hidden restaurant fats, trace allergens, or support medication dosing.
