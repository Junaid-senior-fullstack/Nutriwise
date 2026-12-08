import React, { createContext, useContext, useMemo, useState } from 'react';
import {
  INITIAL_FOOD_DIARY_ENTRIES,
  INITIAL_MACRO_TARGETS,
} from '../data/nutritionMock';
import {
  FoodDiaryEntry,
  MacroTargets,
  MealCategory,
} from '../types/nutrition';

interface NutritionTotals {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  byMeal: Record<MealCategory, number>;
}

interface NutritionContextValue {
  entries: FoodDiaryEntry[];
  targets: MacroTargets;
  totals: NutritionTotals;
  addEntry: (entry: Omit<FoodDiaryEntry, 'id'>) => void;
  updateEntry: (id: string, updated: Omit<FoodDiaryEntry, 'id'>) => void;
  deleteEntry: (id: string) => void;
  setTargets: (targets: MacroTargets) => void;
}

const NutritionContext = createContext<NutritionContextValue | undefined>(
  undefined
);

export function NutritionProvider({ children }: { children: React.ReactNode }) {
  const [entries, setEntries] = useState<FoodDiaryEntry[]>(
    INITIAL_FOOD_DIARY_ENTRIES
  );
  const [targets, setTargets] = useState<MacroTargets>(INITIAL_MACRO_TARGETS);

  const totals = useMemo<NutritionTotals>(() => {
    const byMeal: Record<MealCategory, number> = {
      breakfast: 0,
      lunch: 0,
      dinner: 0,
      snacks: 0,
    };

    let calories = 0;
    let protein = 0;
    let carbs = 0;
    let fat = 0;
    let fiber = 0;

    for (const item of entries) {
      calories += item.calories;
      protein += item.protein;
      carbs += item.carbs;
      fat += item.fat;
      fiber += item.fiber;
      byMeal[item.meal] += item.calories;
    }

    return { calories, protein, carbs, fat, fiber, byMeal };
  }, [entries]);

  const addEntry = (entry: Omit<FoodDiaryEntry, 'id'>) => {
    setEntries((prev) => [
      ...prev,
      { ...entry, id: `fd-${Date.now()}-${Math.random().toString(36).slice(2, 6)}` },
    ]);
  };

  const updateEntry = (id: string, updated: Omit<FoodDiaryEntry, 'id'>) => {
    setEntries((prev) =>
      prev.map((item) => (item.id === id ? { ...updated, id } : item))
    );
  };

  const deleteEntry = (id: string) => {
    setEntries((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <NutritionContext.Provider
      value={{
        entries,
        targets,
        totals,
        addEntry,
        updateEntry,
        deleteEntry,
        setTargets,
      }}
    >
      {children}
    </NutritionContext.Provider>
  );
}

export function useNutrition(): NutritionContextValue {
  const ctx = useContext(NutritionContext);
  if (!ctx) {
    throw new Error('useNutrition must be used within a NutritionProvider');
  }
  return ctx;
}
