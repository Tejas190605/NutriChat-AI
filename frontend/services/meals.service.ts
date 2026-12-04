import apiClient from "@/lib/api/axios";
import { Meal, DailyMealSummary } from "@/types/meal";

export const mealsService = {
  getMeals: async (date?: string): Promise<Meal[]> => {
    const response = await apiClient.get("/meals/", { params: date ? { date } : undefined });
    const rows = Array.isArray(response.data) ? response.data : [];
    return rows.map((m: any) => {
      const items = Array.isArray(m.items) ? m.items : [];
      return {
        id: m.id,
        meal_name: m.name || m.meal_name || "Logged Meal",
        meal_type: m.meal_type || "meal",
        timestamp: m.logged_at || m.created_at || new Date().toISOString(),
        calories: items.reduce((s: number, it: any) => s + Number(it.calories || 0), 0) || Number(m.calories || 0),
        protein: items.reduce((s: number, it: any) => s + Number(it.protein_g ?? it.protein ?? 0), 0) || Number(m.protein_g ?? m.protein ?? 0),
        carbs: items.reduce((s: number, it: any) => s + Number(it.carbs_g ?? it.carbs ?? 0), 0) || Number(m.carbs_g ?? m.carbs ?? 0),
        fat: items.reduce((s: number, it: any) => s + Number(it.fat_g ?? it.fat ?? 0), 0) || Number(m.fat_g ?? m.fat ?? 0),
        source: m.source || "manual",
      };
    });
  },

  logMeal: async (mealData: Partial<Meal>): Promise<{ status: string; meal_id: string }> => {
    const response = await apiClient.post("/meals/", mealData);
    return { status: "created", meal_id: response.data?.id };
  },

  getDailySummary: async (date?: string): Promise<DailyMealSummary> => {
    const response = await apiClient.get("/meals/daily-summary", {
      params: date ? { day: date } : undefined,
    });
    return response.data;
  },
};
