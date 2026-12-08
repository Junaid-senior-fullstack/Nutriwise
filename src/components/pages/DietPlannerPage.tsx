import { useMemo, useState } from 'react';
import { ArrowRight, Check, Plus, RefreshCw } from 'lucide-react';
import { useNavigation } from '../../context/NavigationContext';
import { useNutrition } from '../../context/NutritionContext';
import { DIET_GOAL_PLANS, MEAL_CATEGORY_META } from '../../data/nutritionMock';
import { DietGoalId } from '../../types/nutrition';
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '../ui';

export function DietPlannerPage() {
  const { navigate } = useNavigation();
  const { addEntry } = useNutrition();

  const [selectedGoal, setSelectedGoal] = useState<DietGoalId>('balanced');
  const [selectedDayIndex, setSelectedDayIndex] = useState<number>(0);
  const [viewMode, setViewMode] = useState<'day' | 'week'>('day');
  const [swappedMeals, setSwappedMeals] = useState<Record<string, boolean>>({});
  const [addedKeys, setAddedKeys] = useState<Record<string, boolean>>({});

  const activePlan = useMemo(
    () => DIET_GOAL_PLANS.find((g) => g.id === selectedGoal) ?? DIET_GOAL_PLANS[0],
    [selectedGoal]
  );

  const activeDay = activePlan.weeklyDays[selectedDayIndex] ?? activePlan.weeklyDays[0];

  const getSlotKey = (dayName: string, meal: string) =>
    `${selectedGoal}-${dayName}-${meal}`;

  const toggleSwap = (dayName: string, meal: string) => {
    const key = getSlotKey(dayName, meal);
    setSwappedMeals((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleCopyToDiary = (
    dayName: string,
    slot: (typeof activeDay.slots)[number]
  ) => {
    const key = getSlotKey(dayName, slot.meal);
    const isSwapped = Boolean(swappedMeals[key]);
    addEntry({
      meal: slot.meal,
      name: isSwapped ? slot.alternateTitle : slot.title,
      serving: '1 planned serving',
      calories: isSwapped ? slot.alternateCalories : slot.calories,
      protein: slot.protein,
      carbs: slot.carbs,
      fat: slot.fat,
      fiber: 6,
    });
    setAddedKeys((prev) => ({ ...prev, [key]: true }));
  };

  const dayTotalCalories = activeDay.slots.reduce((sum, slot) => {
    const isSwapped = Boolean(swappedMeals[getSlotKey(activeDay.day, slot.meal)]);
    return sum + (isSwapped ? slot.alternateCalories : slot.calories);
  }, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-slate-200/80 dark:border-slate-800">
        <div>
          <p className="text-xs font-medium text-[#059669] dark:text-emerald-400">
            Weekly Meal Templates · Demo Schedules
          </p>
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white mt-1">
            Diet Planner
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Select a nutrition objective to browse structured 7-day meal schedules.
          </p>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={() => navigate('nutrition')}
          rightIcon={<ArrowRight className="w-4 h-4" />}
        >
          View Food Diary
        </Button>
      </section>

      {/* 4 Goal Selection Cards */}
      <section
        aria-label="Diet Planning Goals"
        className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4"
      >
        {DIET_GOAL_PLANS.map((plan) => {
          const isSelected = plan.id === selectedGoal;
          return (
            <button
              key={plan.id}
              type="button"
              onClick={() => setSelectedGoal(plan.id)}
              className={`text-left p-5 rounded-2xl border transition-all cursor-pointer ${
                isSelected
                  ? 'bg-emerald-50/75 dark:bg-emerald-950/45 border-[#059669] dark:border-emerald-500 shadow-xs'
                  : 'bg-white dark:bg-slate-900 border-slate-200/85 dark:border-slate-800 hover:border-emerald-300 dark:hover:border-emerald-800'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-base font-semibold text-slate-900 dark:text-white">
                  {plan.name}
                </span>
                <span className="text-xs font-mono font-semibold text-[#059669] dark:text-emerald-400 tabular-nums">
                  {plan.dailyCalories} kcal
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
                {plan.tagline}
              </p>
              <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 mt-3 tabular-nums">
                {plan.macroSplitLabel}
              </p>
            </button>
          );
        })}
      </section>

      {/* Weekly Planner Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1.5">
          {activePlan.weeklyDays.map((dayObj, idx) => {
            const isSelected = viewMode === 'day' && selectedDayIndex === idx;
            return (
              <button
                key={dayObj.day}
                type="button"
                onClick={() => {
                  setSelectedDayIndex(idx);
                  setViewMode('day');
                }}
                className={`px-3 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#059669] text-white'
                    : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                {dayObj.shortDay}
              </button>
            );
          })}
        </div>

        <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200/70 dark:border-slate-700/70 self-start md:self-auto">
          <button
            type="button"
            onClick={() => setViewMode('day')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
              viewMode === 'day'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            Day Focus
          </button>
          <button
            type="button"
            onClick={() => setViewMode('week')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
              viewMode === 'week'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            Full Week Grid
          </button>
        </div>
      </div>

      {/* Day Focus View */}
      {viewMode === 'day' ? (
        <Card>
          <CardHeader className="border-b border-slate-100 dark:border-slate-800/80 pb-4">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <CardTitle>
                  {activeDay.day} · {activePlan.name}
                </CardTitle>
                <Badge variant="emerald">{dayTotalCalories} kcal planned</Badge>
              </div>
              <CardDescription>
                Swap any meal for its balanced alternative or log directly to today&apos;s diary.
              </CardDescription>
            </div>
          </CardHeader>

          <CardContent className="px-0 pb-2">
            <ul className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {activeDay.slots.map((slot) => {
                const key = getSlotKey(activeDay.day, slot.meal);
                const isSwapped = Boolean(swappedMeals[key]);
                const isAdded = Boolean(addedKeys[key]);
                const title = isSwapped ? slot.alternateTitle : slot.title;
                const calories = isSwapped ? slot.alternateCalories : slot.calories;

                return (
                  <li
                    key={slot.meal}
                    className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-semibold text-[#059669] dark:text-emerald-400">
                          {MEAL_CATEGORY_META[slot.meal].label}
                        </span>
                        {isSwapped && (
                          <span className="text-[11px] text-slate-400 dark:text-slate-500">
                            · Swapped option
                          </span>
                        )}
                      </div>
                      <p className="text-sm sm:text-base font-medium text-slate-900 dark:text-white mt-0.5">
                        {title}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 tabular-nums">
                        {calories} kcal · P {slot.protein}g · C {slot.carbs}g · F {slot.fat}g
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => toggleSwap(activeDay.day, slot.meal)}
                        leftIcon={<RefreshCw className="w-3.5 h-3.5" />}
                      >
                        Swap Option
                      </Button>
                      <Button
                        variant={isAdded ? 'secondary' : 'primary'}
                        size="sm"
                        onClick={() => handleCopyToDiary(activeDay.day, slot)}
                        leftIcon={
                          isAdded ? (
                            <Check className="w-3.5 h-3.5" />
                          ) : (
                            <Plus className="w-3.5 h-3.5" />
                          )
                        }
                      >
                        {isAdded ? 'Logged' : 'Log to Diary'}
                      </Button>
                    </div>
                  </li>
                );
              })}
            </ul>
          </CardContent>
        </Card>
      ) : (
        /* Full Week Grid View */
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {activePlan.weeklyDays.map((dayObj, idx) => (
            <Card key={dayObj.day} padding="md" className="flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
                  <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                    {dayObj.day}
                  </h3>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedDayIndex(idx);
                      setViewMode('day');
                    }}
                    className="text-xs font-medium text-[#059669] hover:text-[#065F46] dark:text-emerald-400 cursor-pointer"
                  >
                    Customize
                  </button>
                </div>

                <ul className="divide-y divide-slate-100 dark:divide-slate-800/70 mt-1">
                  {dayObj.slots.map((slot) => {
                    const isSwapped = Boolean(
                      swappedMeals[getSlotKey(dayObj.day, slot.meal)]
                    );
                    return (
                      <li key={slot.meal} className="py-2.5">
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="font-medium text-slate-500 dark:text-slate-400">
                            {MEAL_CATEGORY_META[slot.meal].label}
                          </span>
                          <span className="font-mono text-slate-700 dark:text-slate-300 tabular-nums">
                            {isSwapped ? slot.alternateCalories : slot.calories} kcal
                          </span>
                        </div>
                        <p className="text-xs font-medium text-slate-900 dark:text-slate-100 mt-0.5 truncate">
                          {isSwapped ? slot.alternateTitle : slot.title}
                        </p>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
