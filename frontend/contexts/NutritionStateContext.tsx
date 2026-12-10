"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import {
  build30DayDemoWeights,
  build30DayMealHistory,
  DemoMealEntry,
  DemoNutritionProfile,
  getImageForMeal,
  NUTRITION_PROFILES,
  WeightLogEntry,
} from "@/lib/demo-nutrition-data";
import { useAuth } from "@/contexts/AuthContext";
import { mealsService } from "@/services/meals.service";

export interface PlannedMealItem {
  id: string;
  dayOfWeek: string; // Mon..Sun
  mealType: "breakfast" | "lunch" | "dinner" | "snack";
  title: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number | null;
  imageUrl: string;
  ingredients?: Array<{ name: string; serving: string }>;
}

export interface UserPreferences {
  displayName: string;
  units: "metric" | "imperial";
  dietaryPreference: "omnivore" | "vegetarian" | "vegan" | "eggetarian" | "pescatarian";
  cuisinePreferences: string[];
  activityContext: string;
  onboardingCompleted: boolean;
}

interface PersistedDemoState {
  selectedProfileId: string;
  customProfiles?: Record<string, Partial<DemoNutritionProfile>>;
  addedMeals: DemoMealEntry[];
  editedMeals: Record<string, Partial<DemoMealEntry>>;
  deletedMealIds: string[];
  weightLogs: WeightLogEntry[];
  deletedWeightIds: string[];
  plannedMeals: PlannedMealItem[];
  favoriteFoodIds: string[];
  recentFoodIds: string[];
  hydrationByDay: Record<string, number>;
  preferences: UserPreferences;
  tourCompleted: boolean;
}

const DEMO_STORAGE_KEY = "nutrichat_demo_state_v2";

const DEFAULT_PREFERENCES: UserPreferences = {
  displayName: "Guest Demo",
  units: "metric",
  dietaryPreference: "vegetarian",
  cuisinePreferences: ["Indian", "Mediterranean"],
  activityContext: "General daily wellness & moderate activity",
  onboardingCompleted: false,
};

const DEFAULT_PLANNED_MEALS: PlannedMealItem[] = [
  {
    id: "plan-1",
    dayOfWeek: "Mon",
    mealType: "breakfast",
    title: "Rolled Oats, Chia & Berries",
    calories: 320,
    protein: 11,
    carbs: 54,
    fat: 7,
    fiber: 9,
    imageUrl: "/media/foods/oatmeal-berries.webp",
    ingredients: [
      { name: "Rolled Oats", serving: "50g" },
      { name: "Mixed Berries", serving: "80g" },
    ],
  },
  {
    id: "plan-2",
    dayOfWeek: "Mon",
    mealType: "lunch",
    title: "Balanced Indian Thali (Dal, Rice, 2 Rotis)",
    calories: 590,
    protein: 22,
    carbs: 84,
    fat: 17,
    fiber: 12,
    imageUrl: "/media/foods/dal-rice.webp",
    ingredients: [
      { name: "Moong Dal (Cooked)", serving: "180g" },
      { name: "Steamed Basmati Rice", serving: "120g" },
      { name: "Whole Wheat Roti", serving: "2 pieces" },
    ],
  },
  {
    id: "plan-3",
    dayOfWeek: "Tue",
    mealType: "lunch",
    title: "Salmon & Edamame Brown Rice Bowl",
    calories: 630,
    protein: 48,
    carbs: 52,
    fat: 24,
    fiber: 7,
    imageUrl: "/media/foods/salmon-bowl.webp",
    ingredients: [
      { name: "Wild Atlantic Salmon", serving: "160g" },
      { name: "Brown Rice (Cooked)", serving: "150g" },
    ],
  },
  {
    id: "plan-4",
    dayOfWeek: "Wed",
    mealType: "dinner",
    title: "Paneer Curry & 2 Millet Rotis",
    calories: 510,
    protein: 24,
    carbs: 48,
    fat: 24,
    fiber: 8,
    imageUrl: "/media/foods/paneer-curry.webp",
    ingredients: [
      { name: "Paneer (Low-Fat)", serving: "100g" },
      { name: "Whole Wheat Roti", serving: "2 pieces" },
    ],
  },
];

interface NutritionStateContextType {
  isDemoMode: boolean;
  backendSynced: boolean;
  selectedProfileId: string;
  setSelectedProfileId: (id: string) => void;
  activeProfile: DemoNutritionProfile;
  profiles: DemoNutritionProfile[];
  updateProfileTargets: (updates: Partial<DemoNutritionProfile>) => void;
  selectedDate: string;
  setSelectedDate: (date: string) => void;
  availableDays: string[];
  allMeals: DemoMealEntry[];
  dayMeals: DemoMealEntry[];
  getMealsForDay: (dayKey: string) => DemoMealEntry[];
  addMeal: (meal: Omit<DemoMealEntry, "id"> & { id?: string }) => Promise<DemoMealEntry>;
  updateMeal: (id: string, updates: Partial<DemoMealEntry>) => void;
  deleteMeal: (id: string) => DemoMealEntry | null;
  restoreMeal: (meal: DemoMealEntry) => void;
  duplicateMealToDay: (id: string, targetDayKey: string) => void;
  weightHistory: WeightLogEntry[];
  addWeightEntry: (dayKey: string, weightKg: number, note?: string) => void;
  deleteWeightEntry: (id: string) => void;
  plannedMeals: PlannedMealItem[];
  addPlannedMeal: (item: Omit<PlannedMealItem, "id">) => void;
  removePlannedMeal: (id: string) => void;
  favoriteFoodIds: string[];
  toggleFavoriteFood: (id: string) => void;
  recentFoodIds: string[];
  markFoodViewed: (id: string) => void;
  hydrationMl: number;
  setHydrationMl: (ml: number) => void;
  preferences: UserPreferences;
  updatePreferences: (updates: Partial<UserPreferences>) => void;
  tourCompleted: boolean;
  setTourCompleted: (done: boolean) => void;
  resetDemo: () => void;
}

const NutritionStateContext = createContext<NutritionStateContextType | undefined>(undefined);

const initialPersisted = (): PersistedDemoState => ({
  selectedProfileId: NUTRITION_PROFILES[0].id,
  customProfiles: {},
  addedMeals: [],
  editedMeals: {},
  deletedMealIds: [],
  weightLogs: [],
  deletedWeightIds: [],
  plannedMeals: DEFAULT_PLANNED_MEALS,
  favoriteFoodIds: ["FD-001", "FD-017", "FD-049"],
  recentFoodIds: [],
  hydrationByDay: {},
  preferences: DEFAULT_PREFERENCES,
  tourCompleted: false,
});

export function NutritionStateProvider({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, user } = useAuth();
  const baseMeals = useMemo(() => build30DayMealHistory(), []);
  const baseWeights = useMemo(() => build30DayDemoWeights(), []);
  const availableDays = useMemo(
    () => Array.from(new Set(baseMeals.map((m) => m.dayKey))),
    [baseMeals]
  );

  const [selectedDate, setSelectedDate] = useState<string>(
    availableDays[0] || new Date().toISOString().slice(0, 10)
  );
  const [persisted, setPersisted] = useState<PersistedDemoState>(initialPersisted);
  const [hydrated, setHydrated] = useState(false);
  const [liveMeals, setLiveMeals] = useState<DemoMealEntry[] | null>(null);
  const [backendSynced, setBackendSynced] = useState(false);

  // Load isolated guest demo state only when not authenticated
  useEffect(() => {
    if (isAuthenticated) {
      setLiveMeals([]);
      setHydrated(true);
      mealsService
        .getMeals()
        .then((rows) => {
          const mapped: DemoMealEntry[] = rows.map((r) => ({
            id: r.id,
            dayKey: (r.timestamp || new Date().toISOString()).slice(0, 10),
            meal_name: r.meal_name,
            meal_type: (r.meal_type as DemoMealEntry["meal_type"]) || "lunch",
            timestamp: r.timestamp,
            calories: r.calories,
            protein: r.protein,
            carbs: r.carbs,
            fat: r.fat,
            fiber: null,
            source: (r.source as DemoMealEntry["source"]) || "manual",
            provenance: "user_entered",
            imageUrl: getImageForMeal(r.meal_name, r.meal_type || "lunch"),
          }));
          setLiveMeals(mapped);
          setBackendSynced(true);
        })
        .catch(() => {
          setBackendSynced(false);
        });
      return;
    }

    setLiveMeals(null);
    setBackendSynced(false);
    try {
      document.cookie = "nutrichat_demo_mode=1; path=/; max-age=86400; SameSite=Lax";
      const raw = localStorage.getItem(DEMO_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<PersistedDemoState>;
        setPersisted((prev) => ({ ...prev, ...parsed }));
      }
    } catch {
      // ignore storage errors
    } finally {
      setHydrated(true);
    }
  }, [isAuthenticated]);

  const updatePersisted = useCallback(
    (updater: (prev: PersistedDemoState) => PersistedDemoState) => {
      setPersisted((prev) => {
        const next = updater(prev);
        if (!isAuthenticated && hydrated) {
          try {
            localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(next));
          } catch {
            // ignore quota errors
          }
        }
        return next;
      });
    },
    [isAuthenticated, hydrated]
  );

  const profiles = useMemo(() => {
    return NUTRITION_PROFILES.map((p) => ({
      ...p,
      ...(persisted.customProfiles?.[p.id] || {}),
    }));
  }, [persisted.customProfiles]);

  const activeProfile = useMemo(() => {
    return profiles.find((p) => p.id === persisted.selectedProfileId) || profiles[0];
  }, [profiles, persisted.selectedProfileId]);

  const allMeals = useMemo(() => {
    if (isAuthenticated && liveMeals !== null) {
      return [...persisted.addedMeals, ...liveMeals];
    }
    const deletedSet = new Set(persisted.deletedMealIds);
    const mergedBase = baseMeals
      .filter((m) => !deletedSet.has(m.id))
      .map((m) => (persisted.editedMeals[m.id] ? { ...m, ...persisted.editedMeals[m.id] } : m));
    const mergedAdded = persisted.addedMeals
      .filter((m) => !deletedSet.has(m.id))
      .map((m) => (persisted.editedMeals[m.id] ? { ...m, ...persisted.editedMeals[m.id] } : m));
    return [...mergedAdded, ...mergedBase];
  }, [isAuthenticated, liveMeals, baseMeals, persisted]);

  const getMealsForDay = useCallback(
    (dayKey: string) => allMeals.filter((m) => m.dayKey === dayKey),
    [allMeals]
  );

  const dayMeals = useMemo(() => getMealsForDay(selectedDate), [getMealsForDay, selectedDate]);

  const addMeal = useCallback(
    async (mealInput: Omit<DemoMealEntry, "id"> & { id?: string }): Promise<DemoMealEntry> => {
      const entry: DemoMealEntry = {
        ...mealInput,
        id: mealInput.id || `meal-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        imageUrl: mealInput.imageUrl || getImageForMeal(mealInput.meal_name, mealInput.meal_type),
      };

      if (isAuthenticated) {
        try {
          await mealsService.logMeal({
            name: entry.meal_name,
            meal_type: entry.meal_type,
            items: [
              {
                food_name: entry.meal_name,
                calories: entry.calories,
                protein_g: entry.protein,
                carbs_g: entry.carbs,
                fat_g: entry.fat,
                quantity: 1,
                unit: "serving",
              },
            ],
          } as unknown as Parameters<typeof mealsService.logMeal>[0]);
          setBackendSynced(true);
        } catch {
          // keep local optimistic record if offline
        }
      }

      updatePersisted((prev) => ({
        ...prev,
        addedMeals: [entry, ...prev.addedMeals],
      }));
      return entry;
    },
    [isAuthenticated, updatePersisted]
  );

  const updateMeal = useCallback(
    (id: string, updates: Partial<DemoMealEntry>) => {
      updatePersisted((prev) => ({
        ...prev,
        editedMeals: {
          ...prev.editedMeals,
          [id]: { ...(prev.editedMeals[id] || {}), ...updates },
        },
      }));
    },
    [updatePersisted]
  );

  const deleteMeal = useCallback(
    (id: string): DemoMealEntry | null => {
      const existing = allMeals.find((m) => m.id === id) || null;
      updatePersisted((prev) => ({
        ...prev,
        deletedMealIds: Array.from(new Set([...prev.deletedMealIds, id])),
      }));
      return existing;
    },
    [allMeals, updatePersisted]
  );

  const restoreMeal = useCallback(
    (meal: DemoMealEntry) => {
      updatePersisted((prev) => ({
        ...prev,
        deletedMealIds: prev.deletedMealIds.filter((x) => x !== meal.id),
        addedMeals: prev.addedMeals.some((m) => m.id === meal.id)
          ? prev.addedMeals
          : baseMeals.some((m) => m.id === meal.id)
            ? prev.addedMeals
            : [meal, ...prev.addedMeals],
      }));
    },
    [baseMeals, updatePersisted]
  );

  const duplicateMealToDay = useCallback(
    (id: string, targetDayKey: string) => {
      const existing = allMeals.find((m) => m.id === id);
      if (!existing) return;
      void addMeal({
        ...existing,
        id: undefined,
        dayKey: targetDayKey,
        timestamp: `${targetDayKey}T12:30:00.000Z`,
        provenance: "user_entered",
      });
    },
    [allMeals, addMeal]
  );

  const weightHistory = useMemo(() => {
    // Real authenticated users should NEVER get synthetic demo weight numbers
    if (isAuthenticated) {
      return persisted.weightLogs.filter((w) => !w.isSynthetic);
    }
    const deletedSet = new Set(persisted.deletedWeightIds);
    const combined = [...baseWeights, ...persisted.weightLogs].filter((w) => !deletedSet.has(w.id));
    return combined.sort((a, b) => a.dayKey.localeCompare(b.dayKey));
  }, [isAuthenticated, baseWeights, persisted.weightLogs, persisted.deletedWeightIds]);

  const addWeightEntry = useCallback(
    (dayKey: string, weightKg: number, note?: string) => {
      const entry: WeightLogEntry = {
        id: `wt-user-${Date.now()}`,
        dayKey,
        weightKg: Math.round(weightKg * 10) / 10,
        note,
        isSynthetic: false,
      };
      updatePersisted((prev) => ({
        ...prev,
        weightLogs: [...prev.weightLogs.filter((w) => w.dayKey !== dayKey), entry],
      }));
    },
    [updatePersisted]
  );

  const deleteWeightEntry = useCallback(
    (id: string) => {
      updatePersisted((prev) => ({
        ...prev,
        weightLogs: prev.weightLogs.filter((w) => w.id !== id),
        deletedWeightIds: [...prev.deletedWeightIds, id],
      }));
    },
    [updatePersisted]
  );

  const addPlannedMeal = useCallback(
    (item: Omit<PlannedMealItem, "id">) => {
      const newItem: PlannedMealItem = {
        ...item,
        id: `plan-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
      };
      updatePersisted((prev) => ({
        ...prev,
        plannedMeals: [...prev.plannedMeals, newItem],
      }));
    },
    [updatePersisted]
  );

  const removePlannedMeal = useCallback(
    (id: string) => {
      updatePersisted((prev) => ({
        ...prev,
        plannedMeals: prev.plannedMeals.filter((p) => p.id !== id),
      }));
    },
    [updatePersisted]
  );

  const toggleFavoriteFood = useCallback(
    (id: string) => {
      updatePersisted((prev) => {
        const exists = prev.favoriteFoodIds.includes(id);
        return {
          ...prev,
          favoriteFoodIds: exists
            ? prev.favoriteFoodIds.filter((f) => f !== id)
            : [...prev.favoriteFoodIds, id],
        };
      });
    },
    [updatePersisted]
  );

  const markFoodViewed = useCallback(
    (id: string) => {
      updatePersisted((prev) => ({
        ...prev,
        recentFoodIds: [id, ...prev.recentFoodIds.filter((x) => x !== id)].slice(0, 12),
      }));
    },
    [updatePersisted]
  );

  const hydrationMl = persisted.hydrationByDay[selectedDate] ?? (isAuthenticated ? 0 : 1750);

  const setHydrationMl = useCallback(
    (ml: number) => {
      updatePersisted((prev) => ({
        ...prev,
        hydrationByDay: {
          ...prev.hydrationByDay,
          [selectedDate]: Math.max(0, Math.min(6000, ml)),
        },
      }));
    },
    [selectedDate, updatePersisted]
  );

  const updateProfileTargets = useCallback(
    (updates: Partial<DemoNutritionProfile>) => {
      updatePersisted((prev) => ({
        ...prev,
        customProfiles: {
          ...(prev.customProfiles || {}),
          [prev.selectedProfileId]: {
            ...(prev.customProfiles?.[prev.selectedProfileId] || {}),
            ...updates,
          },
        },
      }));
    },
    [updatePersisted]
  );

  const updatePreferences = useCallback(
    (updates: Partial<UserPreferences>) => {
      updatePersisted((prev) => ({
        ...prev,
        preferences: { ...prev.preferences, ...updates },
      }));
    },
    [updatePersisted]
  );

  const setTourCompleted = useCallback(
    (done: boolean) => {
      updatePersisted((prev) => ({ ...prev, tourCompleted: done }));
    },
    [updatePersisted]
  );

  const resetDemo = useCallback(() => {
    const fresh = initialPersisted();
    setPersisted(fresh);
    setSelectedDate(availableDays[0] || new Date().toISOString().slice(0, 10));
    try {
      localStorage.removeItem(DEMO_STORAGE_KEY);
      sessionStorage.removeItem("nutrichat_demo_custom_meals_v1");
    } catch {
      // ignore
    }
  }, [availableDays]);

  const effectivePreferences = useMemo(() => {
    if (isAuthenticated && user) {
      return { ...persisted.preferences, displayName: user.full_name || "Account User" };
    }
    return persisted.preferences;
  }, [isAuthenticated, user, persisted.preferences]);

  return (
    <NutritionStateContext.Provider
      value={{
        isDemoMode: !isAuthenticated,
        backendSynced,
        selectedProfileId: persisted.selectedProfileId,
        setSelectedProfileId: (id: string) =>
          updatePersisted((prev) => ({ ...prev, selectedProfileId: id })),
        activeProfile,
        profiles,
        updateProfileTargets,
        selectedDate,
        setSelectedDate,
        availableDays,
        allMeals,
        dayMeals,
        getMealsForDay,
        addMeal,
        updateMeal,
        deleteMeal,
        restoreMeal,
        duplicateMealToDay,
        weightHistory,
        addWeightEntry,
        deleteWeightEntry,
        plannedMeals: persisted.plannedMeals,
        addPlannedMeal,
        removePlannedMeal,
        favoriteFoodIds: persisted.favoriteFoodIds,
        toggleFavoriteFood,
        recentFoodIds: persisted.recentFoodIds,
        markFoodViewed,
        hydrationMl,
        setHydrationMl,
        preferences: effectivePreferences,
        updatePreferences,
        tourCompleted: persisted.tourCompleted,
        setTourCompleted,
        resetDemo,
      }}
    >
      {children}
    </NutritionStateContext.Provider>
  );
}

export function useNutritionState() {
  const ctx = useContext(NutritionStateContext);
  if (!ctx) {
    throw new Error("useNutritionState must be used within a NutritionStateProvider");
  }
  return ctx;
}
