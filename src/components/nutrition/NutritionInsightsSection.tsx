import { useState } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useNutrition } from '../../context/NutritionContext';
import { useTheme } from '../../context/ThemeContext';
import { NUTRITION_INSIGHTS_14_DAYS } from '../../data/nutritionMock';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui';

type InsightWindow = '7d' | '14d';

export function NutritionInsightsSection() {
  const [windowRange, setWindowRange] = useState<InsightWindow>('7d');
  const { targets, totals } = useNutrition();
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const series =
    windowRange === '7d'
      ? NUTRITION_INSIGHTS_14_DAYS.slice(-7).map((point, idx, arr) =>
          idx === arr.length - 1
            ? {
                ...point,
                calories: totals.calories,
                target: targets.calories,
                protein: totals.protein,
                carbs: totals.carbs,
                fat: totals.fat,
                fiber: totals.fiber,
              }
            : point
        )
      : NUTRITION_INSIGHTS_14_DAYS.map((point, idx, arr) =>
          idx === arr.length - 1
            ? {
                ...point,
                calories: totals.calories,
                target: targets.calories,
                protein: totals.protein,
                carbs: totals.carbs,
                fat: totals.fat,
                fiber: totals.fiber,
              }
            : point
        );

  const avgCalories = Math.round(
    series.reduce((sum, item) => sum + item.calories, 0) / series.length
  );
  const avgProtein = Math.round(
    series.reduce((sum, item) => sum + item.protein, 0) / series.length
  );
  const avgFiber = Math.round(
    series.reduce((sum, item) => sum + item.fiber, 0) / series.length
  );

  const totalMacroGrams = Math.max(1, totals.protein + totals.carbs + totals.fat);
  const macroDistribution = [
    {
      name: 'Protein',
      grams: totals.protein,
      pct: Math.round((totals.protein / totalMacroGrams) * 100),
      color: '#059669',
    },
    {
      name: 'Carbohydrates',
      grams: totals.carbs,
      pct: Math.round((totals.carbs / totalMacroGrams) * 100),
      color: '#0284C7',
    },
    {
      name: 'Healthy Fat',
      grams: totals.fat,
      pct: Math.round((totals.fat / totalMacroGrams) * 100),
      color: '#D97706',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header + Window Selector */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
            Nutrition Insights &amp; Trends
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Historical intake summary &amp; macro balance · Demo Data
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Insights date window"
          className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200/70 dark:border-slate-700/70 self-start sm:self-auto"
        >
          <button
            type="button"
            role="tab"
            aria-selected={windowRange === '7d'}
            onClick={() => setWindowRange('7d')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
              windowRange === '7d'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Last 7 Days
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={windowRange === '14d'}
            onClick={() => setWindowRange('14d')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
              windowRange === '14d'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Last 14 Days
          </button>
        </div>
      </div>

      {/* Summary Metrics Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card padding="md">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Average Daily Calories
          </p>
          <p className="font-display text-2xl font-bold text-slate-900 dark:text-white mt-1.5 tabular-nums">
            {avgCalories.toLocaleString()} kcal
          </p>
          <p className="text-xs text-[#059669] dark:text-emerald-400 mt-1 tabular-nums">
            Target baseline: {targets.calories.toLocaleString()} kcal · Demo Data
          </p>
        </Card>

        <Card padding="md">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Average Daily Protein
          </p>
          <p className="font-display text-2xl font-bold text-slate-900 dark:text-white mt-1.5 tabular-nums">
            {avgProtein} g
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 tabular-nums">
            Goal: {targets.protein} g/day · Demo Data
          </p>
        </Card>

        <Card padding="md">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Average Dietary Fiber
          </p>
          <p className="font-display text-2xl font-bold text-slate-900 dark:text-white mt-1.5 tabular-nums">
            {avgFiber} g
          </p>
          <p className="text-xs text-[#059669] dark:text-emerald-400 mt-1 tabular-nums">
            Recommended: 28–34 g/day · Demo Data
          </p>
        </Card>
      </div>

      {/* Daily Calorie Summary + Macro Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <Card className="lg:col-span-7 min-w-0">
          <CardHeader>
            <div>
              <CardTitle>Daily Calorie Summary</CardTitle>
              <CardDescription>
                Daily intake compared against your {targets.calories.toLocaleString()} kcal target
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-72 w-full min-w-0">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={series}
                  margin={{ top: 12, right: 12, left: -12, bottom: 0 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke={isDark ? '#1E293B' : '#E2E8F0'}
                  />
                  <XAxis
                    dataKey="day"
                    tickLine={false}
                    axisLine={false}
                    tick={{ fontSize: 11, fill: isDark ? '#94A3B8' : '#64748B' }}
                  />
                  <YAxis
                    tickLine={false}
                    axisLine={false}
                    tick={{ fontSize: 11, fill: isDark ? '#94A3B8' : '#64748B' }}
                    domain={[0, 2600]}
                  />
                  <ReferenceLine
                    y={targets.calories}
                    stroke="#065F46"
                    strokeDasharray="4 4"
                  />
                  <Tooltip
                    cursor={{ fill: isDark ? 'rgba(30,41,59,0.45)' : 'rgba(241,245,249,0.75)' }}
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
                    radius={[6, 6, 0, 0]}
                    maxBarSize={36}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-5 min-w-0">
          <CardHeader>
            <div>
              <CardTitle>Macro Distribution</CardTitle>
              <CardDescription>
                Gram proportion from today&apos;s Food Diary entries
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="h-52 w-full min-w-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={macroDistribution}
                    dataKey="grams"
                    nameKey="name"
                    innerRadius={52}
                    outerRadius={78}
                    paddingAngle={3}
                    stroke="none"
                  >
                    {macroDistribution.map((item) => (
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
                    formatter={(value) => [`${value} g`]}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="space-y-2.5 pt-2 border-t border-slate-100 dark:border-slate-800/80">
              {macroDistribution.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between text-xs"
                >
                  <span className="inline-flex items-center gap-2 text-slate-700 dark:text-slate-200 font-medium">
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                    {item.name}
                  </span>
                  <span className="font-mono text-slate-600 dark:text-slate-300 tabular-nums">
                    {item.grams} g ({item.pct}%)
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Nutrition Progress Area Chart */}
      <Card className="min-w-0">
        <CardHeader>
          <div>
            <CardTitle>Nutrition Progress (Protein &amp; Fiber)</CardTitle>
            <CardDescription>
              Daily protein and fiber intake trajectory across {windowRange === '7d' ? '7' : '14'} days · Demo Data
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <div className="h-64 w-full min-w-0">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={series}
                margin={{ top: 10, right: 12, left: -12, bottom: 0 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke={isDark ? '#1E293B' : '#E2E8F0'}
                />
                <XAxis
                  dataKey="day"
                  tickLine={false}
                  axisLine={false}
                  tick={{ fontSize: 11, fill: isDark ? '#94A3B8' : '#64748B' }}
                />
                <YAxis
                  tickLine={false}
                  axisLine={false}
                  tick={{ fontSize: 11, fill: isDark ? '#94A3B8' : '#64748B' }}
                  unit="g"
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: isDark ? '#0F172A' : '#FFFFFF',
                    borderColor: isDark ? '#1E293B' : '#E2E8F0',
                    borderRadius: '12px',
                    fontSize: '12px',
                    color: isDark ? '#F8FAFC' : '#0F172A',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="protein"
                  name="Protein (g)"
                  stroke="#059669"
                  fill="#059669"
                  fillOpacity={0.14}
                  strokeWidth={2}
                />
                <Area
                  type="monotone"
                  dataKey="fiber"
                  name="Fiber (g)"
                  stroke="#0284C7"
                  fill="#0284C7"
                  fillOpacity={0.1}
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
