import {
  DailyInsightPoint,
  DietGoalPlan,
  FoodDiaryEntry,
  MacroTargets,
  MealCategory,
  SampleScanResult,
} from '../types/nutrition';

export const MEAL_CATEGORY_META: Record<
  MealCategory,
  { label: string; recommendedRange: string }
> = {
  breakfast: { label: 'Breakfast', recommendedRange: '400–550 kcal' },
  lunch: { label: 'Lunch', recommendedRange: '550–700 kcal' },
  dinner: { label: 'Dinner', recommendedRange: '500–680 kcal' },
  snacks: { label: 'Snacks', recommendedRange: '150–300 kcal' },
};

export const INITIAL_MACRO_TARGETS: MacroTargets = {
  calories: 2100,
  protein: 130,
  carbs: 220,
  fat: 70,
};

export const INITIAL_FOOD_DIARY_ENTRIES: FoodDiaryEntry[] = [
  {
    id: 'fd-1',
    meal: 'breakfast',
    name: 'Steel-Cut Oats with Blueberries & Chia',
    serving: '1 bowl (320 g)',
    calories: 380,
    protein: 16,
    carbs: 56,
    fat: 10,
    fiber: 9,
  },
  {
    id: 'fd-2',
    meal: 'breakfast',
    name: 'Plain Greek Yogurt (2%)',
    serving: '150 g',
    calories: 110,
    protein: 15,
    carbs: 6,
    fat: 3,
    fiber: 0,
  },
  {
    id: 'fd-3',
    meal: 'lunch',
    name: 'Mediterranean Grilled Chicken Quinoa Bowl',
    serving: '1 plate (410 g)',
    calories: 560,
    protein: 44,
    carbs: 54,
    fat: 18,
    fiber: 8,
  },
  {
    id: 'fd-4',
    meal: 'snacks',
    name: 'Honeycrisp Apple & Almond Butter',
    serving: '1 medium apple + 1 tbsp',
    calories: 195,
    protein: 4,
    carbs: 26,
    fat: 9,
    fiber: 5,
  },
  {
    id: 'fd-5',
    meal: 'dinner',
    name: 'Herb-Baked Salmon with Roasted Asparagus',
    serving: '1 fillet (160 g) + sides',
    calories: 445,
    protein: 36,
    carbs: 20,
    fat: 22,
    fiber: 5,
  },
];

export interface SampleScannerPreset {
  id: string;
  label: string;
  imageUrl: string;
  result: SampleScanResult;
}

export const SAMPLE_SCANNER_PRESETS: SampleScannerPreset[] = [
  {
    id: 'salmon-bowl',
    label: 'Salmon Quinoa Bowl',
    imageUrl: '/src/assets/images/sample_salmon_bowl_1796226784012.jpg',
    result: {
      mealName: 'Grilled Salmon & Avocado Quinoa Bowl (Sample)',
      servingSize: '1 bowl (~430 g)',
      calories: 590,
      protein: 39,
      carbs: 48,
      fat: 26,
      fiber: 10,
      sodiumMg: 480,
      ingredients: [
        'Atlantic Salmon (150 g)',
        'Tri-color Quinoa (130 g)',
        'Sliced Avocado (65 g)',
        'Edamame & Baby Spinach',
        'Cherry Tomatoes & Lemon Tahini',
      ],
      recommendedMeal: 'lunch',
    },
  },
  {
    id: 'berry-oats',
    label: 'Blueberry Chia Oats',
    imageUrl: '/src/assets/images/sample_berry_oats_1796226783737.jpg',
    result: {
      mealName: 'Warm Oats with Blueberries & Greek Yogurt (Sample)',
      servingSize: '1 bowl (~340 g)',
      calories: 420,
      protein: 19,
      carbs: 58,
      fat: 12,
      fiber: 9,
      sodiumMg: 145,
      ingredients: [
        'Rolled Oats (65 g)',
        'Fresh Blueberries (75 g)',
        'Plain Greek Yogurt (90 g)',
        'Sliced Almonds & Chia Seeds',
      ],
      recommendedMeal: 'breakfast',
    },
  },
];

export const GENERIC_UPLOAD_SAMPLE_RESULT: SampleScanResult = {
  mealName: 'Balanced Whole-Food Plate (Sample Demo Estimate)',
  servingSize: '1 standard plate (~380 g)',
  calories: 485,
  protein: 32,
  carbs: 46,
  fat: 18,
  fiber: 8,
  sodiumMg: 420,
  ingredients: [
    'Lean Protein Portion (Sample)',
    'Complex Whole Grain Base (Sample)',
    'Mixed Non-Starchy Vegetables (Sample)',
    'Olive Oil & Herb Dressing (Sample)',
  ],
  recommendedMeal: 'lunch',
};

const DAYS_OF_WEEK = [
  { day: 'Monday', shortDay: 'Mon' },
  { day: 'Tuesday', shortDay: 'Tue' },
  { day: 'Wednesday', shortDay: 'Wed' },
  { day: 'Thursday', shortDay: 'Thu' },
  { day: 'Friday', shortDay: 'Fri' },
  { day: 'Saturday', shortDay: 'Sat' },
  { day: 'Sunday', shortDay: 'Sun' },
];

function buildGoalDays(
  templates: Array<{
    breakfast: [string, number, number, number, number, string, number];
    lunch: [string, number, number, number, number, string, number];
    dinner: [string, number, number, number, number, string, number];
    snacks: [string, number, number, number, number, string, number];
  }>
) {
  return DAYS_OF_WEEK.map((d, index) => {
    const t = templates[index % templates.length];
    return {
      day: d.day,
      shortDay: d.shortDay,
      slots: [
        {
          meal: 'breakfast' as const,
          title: t.breakfast[0],
          calories: t.breakfast[1],
          protein: t.breakfast[2],
          carbs: t.breakfast[3],
          fat: t.breakfast[4],
          alternateTitle: t.breakfast[5],
          alternateCalories: t.breakfast[6],
        },
        {
          meal: 'lunch' as const,
          title: t.lunch[0],
          calories: t.lunch[1],
          protein: t.lunch[2],
          carbs: t.lunch[3],
          fat: t.lunch[4],
          alternateTitle: t.lunch[5],
          alternateCalories: t.lunch[6],
        },
        {
          meal: 'dinner' as const,
          title: t.dinner[0],
          calories: t.dinner[1],
          protein: t.dinner[2],
          carbs: t.dinner[3],
          fat: t.dinner[4],
          alternateTitle: t.dinner[5],
          alternateCalories: t.dinner[6],
        },
        {
          meal: 'snacks' as const,
          title: t.snacks[0],
          calories: t.snacks[1],
          protein: t.snacks[2],
          carbs: t.snacks[3],
          fat: t.snacks[4],
          alternateTitle: t.snacks[5],
          alternateCalories: t.snacks[6],
        },
      ],
    };
  });
}

export const DIET_GOAL_PLANS: DietGoalPlan[] = [
  {
    id: 'weight-loss',
    name: 'Weight Loss',
    tagline: 'High-volume vegetables and lean protein for steady satiety.',
    dailyCalories: 1750,
    macroSplitLabel: '35% Protein · 38% Carbs · 27% Fat',
    weeklyDays: buildGoalDays([
      {
        breakfast: ['Egg White & Spinach Scramble + Berries', 340, 28, 30, 11, 'Greek Yogurt Chia Cup', 320],
        lunch: ['Grilled Lemon Chicken Salad & Farro', 490, 42, 44, 15, 'Tuna & White Bean Greens', 470],
        dinner: ['Baked Cod, Roasted Zucchini & Wild Rice', 520, 40, 48, 16, 'Herb Turkey Lettuce Wraps', 500],
        snacks: ['Cucumber Slices, Hummus & Almonds', 210, 8, 18, 12, 'Cottage Cheese & Strawberries', 190],
      },
      {
        breakfast: ['Cottage Cheese Berry & Flax Bowl', 330, 27, 29, 10, 'Avocado Poached Egg Toast', 360],
        lunch: ['Turkey & Roasted Pepper Quinoa Bowl', 500, 40, 46, 15, 'Lentil & Kale Herb Soup', 460],
        dinner: ['Seared Tofu & Broccoli Ginger Stir-Fry', 510, 34, 52, 16, 'Grilled Sea Bass & Asparagus', 520],
        snacks: ['Sliced Pear & Roasted Pumpkin Seeds', 200, 7, 24, 9, 'Boiled Eggs & Cherry Tomatoes', 180],
      },
      {
        breakfast: ['Protein Berry Smoothie with Spinach', 340, 30, 34, 8, 'Oatmeal & Egg Whites', 350],
        lunch: ['Mediterranean Chickpea & Feta Salad', 480, 26, 48, 18, 'Chicken & Broccoli Grain Bowl', 510],
        dinner: ['Herb Chicken Breast & Cauliflower Mash', 510, 46, 36, 17, 'Shrimp & Zucchini Noodles', 470],
        snacks: ['Plain Kefir & Walnuts', 210, 11, 14, 13, 'Edamame Sea Salt Pods', 190],
      },
    ]),
  },
  {
    id: 'weight-gain',
    name: 'Weight Gain',
    tagline: 'Calorie-dense whole foods supporting healthy steady weight gain.',
    dailyCalories: 2650,
    macroSplitLabel: '25% Protein · 48% Carbs · 27% Fat',
    weeklyDays: buildGoalDays([
      {
        breakfast: ['Whole-Grain Oats, Peanut Butter & Banana', 640, 24, 84, 24, '3-Egg Avocado Toast & Smoothie', 670],
        lunch: ['Salmon, Brown Rice, Edamame & Tahini', 780, 45, 78, 30, 'Chicken Pesto Pasta & Greens', 790],
        dinner: ['Grass-Fed Beef Bowl with Sweet Potato', 790, 48, 76, 28, 'Chickpea Coconut Curry & Rice', 750],
        snacks: ['Trail Mix, Dates & Greek Yogurt', 440, 18, 48, 20, 'Banana Almond Milk Shake', 420],
      },
      {
        breakfast: ['Ricotta Pancakes with Walnuts & Honey', 650, 26, 78, 25, 'Scrambled Eggs, Feta & Sourdough', 630],
        lunch: ['Turkey Avocado Bagel & Lentil Soup', 760, 44, 82, 26, 'Teriyaki Chicken & Jasmine Rice', 780],
        dinner: ['Pesto Salmon, Quinoa & Roasted Squash', 800, 46, 74, 32, 'Lamb Kofta, Couscous & Hummus', 810],
        snacks: ['Cottage Cheese, Granola & Mango', 420, 22, 52, 14, 'Peanut Butter Toast & Milk', 430],
      },
    ]),
  },
  {
    id: 'muscle-building',
    name: 'Muscle Building',
    tagline: 'High-protein distribution timed around resistance training.',
    dailyCalories: 2400,
    macroSplitLabel: '35% Protein · 42% Carbs · 23% Fat',
    weeklyDays: buildGoalDays([
      {
        breakfast: ['3 Eggs, Chicken Sausage & Oats', 560, 42, 52, 19, 'Protein Oats & Almond Butter', 550],
        lunch: ['Double Chicken Quinoa & Black Bean Bowl', 680, 56, 68, 17, 'Lean Beef & Jasmine Rice Bowl', 690],
        dinner: ['Grilled Salmon, Sweet Potato & Broccoli', 670, 46, 60, 23, 'Seared Tuna & Buckwheat Noodles', 650],
        snacks: ['Greek Yogurt, Whey & Blueberries', 360, 38, 32, 7, 'Cottage Cheese & Pineapple', 340],
      },
      {
        breakfast: ['High-Protein Skyr Parfait & Granola', 530, 40, 56, 14, 'Tofu & Egg White Power Scramble', 520],
        lunch: ['Turkey Breast Wrap, Hummus & Edamame', 660, 52, 64, 18, 'Grilled Shrimp & Farro Salad', 640],
        dinner: ['Herb Sirloin, Roasted Potatoes & Greens', 710, 54, 62, 24, 'Tempeh & Lentil Bolognese Pasta', 680],
        snacks: ['Chocolate Milk & Roasted Almonds', 360, 24, 34, 14, 'Hard-Boiled Eggs & Rice Cakes', 330],
      },
    ]),
  },
  {
    id: 'balanced',
    name: 'Balanced Nutrition',
    tagline: 'Mediterranean-inspired equilibrium for sustained daily energy.',
    dailyCalories: 2100,
    macroSplitLabel: '28% Protein · 44% Carbs · 28% Fat',
    weeklyDays: buildGoalDays([
      {
        breakfast: ['Steel-Cut Oats, Blueberries & Chia', 460, 18, 62, 14, 'Poached Eggs & Avocado Sourdough', 470],
        lunch: ['Mediterranean Chicken & Quinoa Bowl', 590, 42, 56, 20, 'Roasted Veggie & Falafel Plate', 570],
        dinner: ['Herb Salmon, Asparagus & Herbed Couscous', 620, 40, 54, 24, 'Lemon Herb Cod & Lentil Ragout', 590],
        snacks: ['Honeycrisp Apple & Almond Butter', 240, 6, 28, 12, 'Olives, Cherry Tomatoes & Feta', 230],
      },
      {
        breakfast: ['Greek Yogurt, Fig & Walnut Bowl', 440, 22, 46, 18, 'Spinach Mushroom Frittata & Fruit', 450],
        lunch: ['Tuna Nicoise with Olive Oil & Potatoes', 580, 38, 48, 22, 'White Bean & Kale Minestrone + Bread', 560],
        dinner: ['Grilled Chicken, Roasted Carrots & Farro', 610, 44, 58, 19, 'Tofu Peanut Stir-Fry & Brown Rice', 600],
        snacks: ['Roasted Chickpeas & Dark Chocolate', 230, 8, 26, 10, 'Hummus & Bell Pepper Strips', 210],
      },
    ]),
  },
];

export const NUTRITION_INSIGHTS_14_DAYS: DailyInsightPoint[] = [
  { day: 'Nov 19', calories: 1980, target: 2100, protein: 122, carbs: 210, fat: 68, fiber: 28 },
  { day: 'Nov 20', calories: 2140, target: 2100, protein: 134, carbs: 225, fat: 72, fiber: 31 },
  { day: 'Nov 21', calories: 2040, target: 2100, protein: 128, carbs: 205, fat: 70, fiber: 29 },
  { day: 'Nov 22', calories: 1920, target: 2100, protein: 118, carbs: 195, fat: 66, fiber: 26 },
  { day: 'Nov 23', calories: 2210, target: 2100, protein: 138, carbs: 235, fat: 74, fiber: 33 },
  { day: 'Nov 24', calories: 2060, target: 2100, protein: 130, carbs: 212, fat: 68, fiber: 30 },
  { day: 'Nov 25', calories: 2090, target: 2100, protein: 132, carbs: 216, fat: 69, fiber: 31 },
  { day: 'Nov 26', calories: 2010, target: 2100, protein: 126, carbs: 208, fat: 66, fiber: 29 },
  { day: 'Nov 27', calories: 2150, target: 2100, protein: 135, carbs: 224, fat: 72, fiber: 32 },
  { day: 'Nov 28', calories: 1970, target: 2100, protein: 124, carbs: 198, fat: 68, fiber: 28 },
  { day: 'Nov 29', calories: 2080, target: 2100, protein: 131, carbs: 215, fat: 70, fiber: 31 },
  { day: 'Nov 30', calories: 2120, target: 2100, protein: 136, carbs: 218, fat: 71, fiber: 34 },
  { day: 'Dec 1', calories: 2035, target: 2100, protein: 129, carbs: 210, fat: 67, fiber: 30 },
  { day: 'Dec 2', calories: 1690, target: 2100, protein: 115, carbs: 162, fat: 62, fiber: 27 },
];
