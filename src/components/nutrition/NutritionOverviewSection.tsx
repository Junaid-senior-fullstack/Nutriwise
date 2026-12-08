import { useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Check, Pencil, ScanLine, UtensilsCrossed } from 'lucide-react';
import { useNavigation } from '../../context/NavigationContext';
import { useNutrition } from '../../context/NutritionContext';
import { useTheme } from '../../context/ThemeContext';
import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui';

interface NutritionOverviewSectionProps {
  onOpenDiary: () => void;
}

export function NutritionOverviewSection({ onOpenDiary }: NutritionOverviewSectionProps) {
  const { navigate } = useNavigation();
  const { targets, totals, setTargets } = useNutrition();
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const [isEditingTarget, setIsEditingTarget] = useState(false);
  const [targetDraft, setTargetDraft] = useState(String(targets.calories));
  const [targetError, setTargetError] = useState('');

  const caloriePercent = Math.min(
    100,
    Math.round((totals.calories / Math.max(1, targets.calories)) * 100)
  );
  const remainingCalories = targets.calories - totals.calories;

  const macroCards = [
    {
      label: 'Daily Calories',
      consumed: totals.calories,
      target: targets.calories,
      unit: 'kcal',
      color: '#059669',
      subtitle:
        remainingCalories >= 0
          ? `${remainingCalories} kcal remaining · Demo Data`
          : `${Math.abs(remainingCalories)} kcal over target · Demo Data`,
    },
    {
      label: 'Protein Intake',
      consumed: totals.protein,
      target: targets.protein,
      unit: 'g',
      color: '#059669',
      subtitle: `${Math.round((totals.protein / Math.max(1, targets.protein)) * 100)}% of daily target`,
    },
    {
      label: 'Carbohydrates',
      consumed: totals.carbs,
      target: targets.carbs,
      unit: 'g',
      color: '#0284C7',
      subtitle: `${Math.round((totals.carbs / Math.max(1, targets.carbs)) * 100)}% of daily target`,
    },
    {
      label: 'Fat Intake',
      consumed: totals.fat,
      target: targets.fat,
      unit: 'g',
      color: '#D97706',
      subtitle: `${Math.round((totals.fat / Math.max(1, targets.fat)) * 100)}% of daily target`,
    },
  ];

  const macroCalorieSplit = [
    { name: 'Protein (4 kcal/g)', value: totals.protein * 4, color: '#059669' },
    { name: 'Carbs (4 kcal/g)', value: totals.carbs * 4, color: '#0284C7' },
    { name: 'Fat (9 kcal/g)', value: totals.fat * 9, color: '#D97706' },
  ];

  const mealDistribution = [
    { meal: 'Breakfast', calories: totals.byMeal.breakfast },
    { meal: 'Lunch', calories: totals.byMeal.lunch },
    { meal: 'Dinner', calories: totals.byMeal.dinner },
    { meal: 'Snacks', calories: totals.byMeal.snacks },
  ];

  const handleSaveTarget = () => {
    const parsed = Number(targetDraft);
    if (Number.isNaN(parsed) || parsed < 1000 || parsed > 5000) {
      setTargetError('Enter a target between 1,000 and 5,000 kcal.');
      return;
    }
    setTargets({
      calories: Math.round(parsed),
      protein: Math.round((parsed * 0.25) / 4),
      carbs: Math.round((parsed * 0.45) / 4),
      fat: Math.round((parsed * 0.3) / 9),
    });
    setTargetError('');
    setIsEditingTarget(false);
  };

  return (
    <div className="space-y-6">
      {/* Top Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
            Today&apos;s Nutrition Summary
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Synced live with your Food Diary entries · Demo Data
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          {isEditingTarget ? (
            <div className="flex flex-col items-start sm:items-end gap-1">
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  min={1000}
                  max={5000}
                  value={targetDraft}
                  onChange={(e) => {
                    setTargetDraft(e.target.value);
                    if (targetError) setTargetError('');
                  }}
                  aria-label="Daily calorie target"
                  className="w-28 h-9 px-3 rounded-xl bg-white dark:bg-slate-900 border border-[#059669] text-sm tabular-nums font-mono text-slate-900 dark:text-white focus:outline-none"
                />
                <Button
                  size="sm"
                  variant="primary"
                  onClick={handleSaveTarget}
                  leftIcon={<Check className="w-3.5 h-3.5" />}
                >
                  Save Goal
                </Button>
              </div>
              {targetError && (
                <p className="text-xs text-rose-600 dark:text-rose-400">{targetError}</p>
              )}
            </div>
          ) : (
            <Button
              size="sm"
              variant="outline"
              onClick={() => {
                setTargetDraft(String(targets.calories));
                setIsEditingTarget(true);
              }}
              leftIcon={<Pencil className="w-3.5 h-3.5" />}
            >
              Edit Calorie Target
            </Button>
          )}
          <Button
            size="sm"
            variant="secondary"
            onClick={onOpenDiary}
            leftIcon={<UtensilsCrossed className="w-3.5 h-3.5" />}
          >
            Open Food Diary
          </Button>
          <Button
            size="sm"
            variant="primary"
            onClick={() => navigate('food-scanner')}
            leftIcon={<ScanLine className="w-3.5 h-3.5" />}
          >
            Scan Food
          </Button>
        </div>
      </div>

      {/* 4 KPI Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {macroCards.map((card) => {
          const pct = Math.min(
            100,
            Math.round((card.consumed / Math.max(1, card.target)) * 100)
          );
          return (
            <Card key={card.label} padding="md">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {card.label}
              </p>
              <div className="mt-2 flex items-baseline gap-1.5">
                <span className="font-display text-2xl font-bold text-slate-900 dark:text-white tabular-nums">
                  {card.consumed.toLocaleString()}
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                  / {card.target.toLocaleString()} {card.unit}
                </span>
              </div>
              <div className="mt-3 h-2 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{ width: `${pct}%`, backgroundColor: card.color }}
                />
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-2.5 tabular-nums">
                {card.subtitle}
              </p>
            </Card>
          );
        })}
      </div>

      {/* Two Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Macro Energy Donut */}
        <Card className="lg:col-span-5 min-w-0">
          <CardHeader>
            <div>
              <CardTitle>Caloric Macro Split</CardTitle>
              <CardDescription>
                Energy contribution by macronutrient · {caloriePercent}% of target
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="relative h-56 w-full min-w-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={macroCalorieSplit}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={58}
                    outerRadius={82}
                    paddingAngle={3}
                    stroke="none"
                  >
                    {macroCalorieSplit.map((item) => (
                      <Cell key={item.name} fill={item.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: isDark ? '#0F172A' : '#FFFFFF',
                      borderColor: isDark ? '#1E293B' : '#E2E8F0',
                      borderRadius: '12px',
                      fontSize: '12px',
                      color: isDark ? '#F8FAFC' : '#0F172A',
                    }}
                    formatter={(value) => [`${value} kcal`]}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-display text-xl font-bold text-slate-900 dark:text-white tabular-nums">
                  {totals.calories.toLocaleString()}
                </span>
                <span className="text-[11px] text-slate-500 dark:text-slate-400">
                  kcal logged
                </span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 pt-3 border-t border-slate-100 dark:border-slate-800/80 text-center">
              {macroCalorieSplit.map((m) => (
                <div key={m.name}>
                  <div className="inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: m.color }}
                    />
                    <span>{m.name.split(' ')[0]}</span>
                  </div>
                  <p className="font-display text-sm font-semibold text-slate-900 dark:text-white mt-0.5 tabular-nums">
                    {m.value} kcal
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Meal Calorie Breakdown */}
        <Card className="lg:col-span-7 min-w-0">
          <CardHeader>
            <div>
              <CardTitle>Calories by Meal</CardTitle>
              <CardDescription>
                Distribution across Breakfast, Lunch, Dinner, and Snacks
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-72 w-full min-w-0">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={mealDistribution}
                  margin={{ top: 12, right: 12, left: -12, bottom: 0 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke={isDark ? '#1E293B' : '#E2E8F0'}
                  />
                  <XAxis
                    dataKey="meal"
                    tickLine={false}
                    axisLine={false}
                    tick={{ fontSize: 12, fill: isDark ? '#94A3B8' : '#64748B' }}
                  />
                  <YAxis
                    tickLine={false}
                    axisLine={false}
                    tick={{ fontSize: 12, fill: isDark ? '#94A3B8' : '#64748B' }}
                    unit=" kcal"
                  />
                  <Tooltip
                    cursor={{ fill: isDark ? 'rgba(30,41,59,0.5)' : 'rgba(241,245,249,0.8)' }}
                    contentStyle={{
                      backgroundColor: isDark ? '#0F172A' : '#FFFFFF',
                      borderColor: isDark ? '#1E293B' : '#E2E8F0',
                      borderRadius: '12px',
                      fontSize: '12px',
                      color: isDark ? '#F8FAFC' : '#0F172A',
                    }}
                    formatter={(value) => [`${value} kcal`, 'Calories']}
                  />
                  <Bar
                    dataKey="calories"
                    fill="#059669"
                    radius={[8, 8, 0, 0]}
                    maxBarSize={56}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
