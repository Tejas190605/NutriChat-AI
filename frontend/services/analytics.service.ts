import apiClient from "@/lib/api/axios";

export interface WeightTrajectoryPoint {
  date: string;
  actual?: number;
  predicted: number;
}

export interface HabitItem {
  id: string;
  name: string;
  streak: number;
  completed_today: boolean;
}

export const analyticsService = {
  getDailyAnalytics: async () => {
    const response = await apiClient.get("/analytics/daily");
    return response.data;
  },

  getWeightPredictions: async (): Promise<WeightTrajectoryPoint[]> => {
    const response = await apiClient.get("/analytics/predictions");
    return Array.isArray(response.data?.forecast_trend) ? response.data.forecast_trend : [];
  },

  getHabits: async (): Promise<HabitItem[]> => {
    return [];
  },
};
