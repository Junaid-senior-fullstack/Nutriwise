import { ArrowRight } from 'lucide-react';
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { useNavigation } from '../../context/NavigationContext';
import { useNutrition } from '../../context/NutritionContext';
import { useTheme } from '../../context/ThemeContext';
import { Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../ui';

export function NutritionOverviewCard() {
  const { navigate } = useNavigation();
  const { totals, targets } = useNutrition();
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const consumed = totals.calories;
  const goal = targets.calories;
  const remaining = Math.max(0, goal - consumed);
  const percent = Math.round((consumed / Math.max(1, goal)) * 100);

  const ringData = [
    { name: 'Consumed', value: consumed, color: '#059669' },
    { name: 'Remaining', value: remaining, color: isDark ? '#1E293B' : '#E2E8F0' },
  ];

  const macros = [
    {
      id: 'protein',
      label: 'Protein',
      consumed: totals.protein,
      goal: targets.protein,
      unit: 'g',
      color: '#059669',
    },
    {
      id: 'carbs',
      label: 'Carbohydrates',
      consumed: totals.carbs,
      goal: targets.carbs,
      unit: 'g',
      color: '#0284C7',
    },
    {
      id: 'fat',
      label: 'Healthy Fat',
      consumed: totals.fat,
      goal: targets.fat,
      unit: 'g',
      color: '#D97706',
    },
  ];

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <div>
          <CardTitle>Nutrition Overview</CardTitle>
          <CardDescription>Daily calorie & macro balance · Demo Data</CardDescription>
        </div>
      </CardHeader>

      <CardContent className="flex-1 flex flex-col justify-between gap-6">
        {/* Circular Progress Ring + Calorie Readout */}
        <div
          onClick={() => navigate('nutrition')}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              navigate('nutrition');
            }
          }}
          className="flex flex-col sm:flex-row items-center gap-6 cursor-pointer group"
        >
          <div className="relative w-40 h-40 shrink-0">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={ringData}
                  dataKey="value"
                  innerRadius={54}
                  outerRadius={72}
                  startAngle={90}
                  endAngle={-270}
                  stroke="none"
                  cornerRadius={6}
                >
                  {ringData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: isDark ? '#0F172A' : '#FFFFFF',
                    borderColor: isDark ? '#1E293B' : '#E2E8F0',
                    borderRadius: '10px',
                    fontSize: '12px',
                    color: isDark ? '#F8FAFC' : '#0F172A',
                  }}
                  formatter={(value) => [`${value} kcal`]}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="font-display text-2xl font-bold text-slate-900 dark:text-white tabular-nums">
                {percent}%
              </span>
              <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 tabular-nums">
                {remaining} kcal left
              </span>
            </div>
          </div>

          <div className="flex-1 w-full space-y-2 text-center sm:text-left">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Daily Calorie Goal
            </p>
            <p className="font-display text-2xl font-bold text-slate-900 dark:text-white tabular-nums">
              {consumed.toLocaleString()}{' '}
              <span className="text-sm font-normal text-slate-500 dark:text-slate-400">
                / {goal.toLocaleString()} kcal
              </span>
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Balanced energy distribution across three logged meals today.
            </p>
          </div>
        </div>

        {/* Macronutrient Bars */}
        <div className="space-y-3.5 pt-4 border-t border-slate-100 dark:border-slate-800/80">
          {macros.map((macro) => {
            const pct = Math.min(100, Math.round((macro.consumed / Math.max(1, macro.goal)) * 100));
            return (
              <div key={macro.id} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-slate-700 dark:text-slate-200">
                    {macro.label}
                  </span>
                  <span className="text-slate-500 dark:text-slate-400 tabular-nums">
                    <strong className="font-semibold text-slate-900 dark:text-white">
                      {macro.consumed}
                      {macro.unit}
                    </strong>{' '}
                    / {macro.goal}
                    {macro.unit} ({pct}%)
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{ width: `${pct}%`, backgroundColor: macro.color }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>

      <CardFooter>
        <span className="text-xs text-slate-500 dark:text-slate-400">
          Sample daily intake
        </span>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate('nutrition')}
          rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
        >
          Open Nutrition Log
        </Button>
      </CardFooter>
    </Card>
  );
}
