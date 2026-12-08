export type MealCategory = 'breakfast' | 'lunch' | 'dinner' | 'snacks';

export interface FoodDiaryEntry {
  id: string;
  meal: MealCategory;
  name: string;
  serving: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
}

export interface MacroTargets {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

export interface SampleScanResult {
  mealName: string;
  servingSize: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  sodiumMg: number;
  ingredients: string[];
  recommendedMeal: MealCategory;
}

export type DietGoalId =
  | 'weight-loss'
  | 'weight-gain'
  | 'muscle-building'
  | 'balanced';

export interface PlannedMealSlot {
  meal: MealCategory;
  title: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  alternateTitle: string;
  alternateCalories: number;
}

export interface WeeklyDayPlan {
  day: string;
  shortDay: string;
  slots: PlannedMealSlot[];
}

export interface DietGoalPlan {
  id: DietGoalId;
  name: string;
  tagline: string;
  dailyCalories: number;
  macroSplitLabel: string;
  weeklyDays: WeeklyDayPlan[];
}

export interface DailyInsightPoint {
  day: string;
  calories: number;
  target: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
}
