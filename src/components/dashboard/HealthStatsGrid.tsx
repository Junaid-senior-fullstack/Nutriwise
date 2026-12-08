import React from 'react';
import { ArrowUpRight, Droplets, Flame, Footprints, HeartPulse, Plus } from 'lucide-react';
import { useNavigation } from '../../context/NavigationContext';
import { useNutrition } from '../../context/NutritionContext';
import { RouteId } from '../../types/navigation';
import { Card } from '../ui';

interface HealthStatsGridProps {
  waterLiters: number;
  onAddWater: () => void;
}

interface StatCardConfig {
  id: string;
  label: string;
  value: string;
  unit: string;
  context: string;
  progressPercent: number;
  route: RouteId;
  icon: React.ReactNode;
  accentText: string;
  accentBg: string;
  barColor: string;
}

export function HealthStatsGrid({ waterLiters, onAddWater }: HealthStatsGridProps) {
  const { navigate } = useNavigation();
  const { totals, targets } = useNutrition();

  const waterPercent = Math.min(100, Math.round((waterLiters / 2.5) * 100));
  const caloriePercent = Math.min(
    100,
    Math.round((totals.calories / Math.max(1, targets.calories)) * 100)
  );
  const caloriesLeft = targets.calories - totals.calories;

  const stats: StatCardConfig[] = [
    {
      id: 'heart-rate',
      label: 'Heart Rate',
      value: '68',
      unit: 'bpm',
      context: 'Resting · Demo Data',
      progressPercent: 72,
      route: 'health-reports',
      icon: <HeartPulse className="w-5 h-5" aria-hidden="true" />,
      accentText: 'text-rose-600 dark:text-rose-400',
      accentBg: 'bg-rose-50 dark:bg-rose-950/50',
      barColor: 'bg-rose-500',
    },
    {
      id: 'steps-today',
      label: 'Steps Today',
      value: '7,840',
      unit: '/ 10,000',
      context: '78% of goal · Demo Data',
      progressPercent: 78,
      route: 'fitness',
      icon: <Footprints className="w-5 h-5" aria-hidden="true" />,
      accentText: 'text-[#059669] dark:text-emerald-400',
      accentBg: 'bg-emerald-50 dark:bg-emerald-950/60',
      barColor: 'bg-[#059669]',
    },
    {
      id: 'water-intake',
      label: 'Water Intake',
      value: waterLiters.toFixed(2).replace(/\.?0+$/, ''),
      unit: 'L / 2.5 L',
      context: `${waterPercent}% hydrated · Demo Data`,
      progressPercent: waterPercent,
      route: 'reminders',
      icon: <Droplets className="w-5 h-5" aria-hidden="true" />,
      accentText: 'text-sky-600 dark:text-sky-400',
      accentBg: 'bg-sky-50 dark:bg-sky-950/50',
      barColor: 'bg-sky-500',
    },
    {
      id: 'daily-calories',
      label: 'Daily Calories',
      value: totals.calories.toLocaleString(),
      unit: `/ ${targets.calories.toLocaleString()} kcal`,
      context:
        caloriesLeft >= 0
          ? `${caloriesLeft} kcal left · Demo Data`
          : `${Math.abs(caloriesLeft)} kcal over · Demo Data`,
      progressPercent: caloriePercent,
      route: 'nutrition',
      icon: <Flame className="w-5 h-5" aria-hidden="true" />,
      accentText: 'text-amber-600 dark:text-amber-400',
      accentBg: 'bg-amber-50 dark:bg-amber-950/50',
      barColor: 'bg-amber-500',
    },
  ];

  return (
    <section aria-label="Health Statistics" className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <Card
          key={stat.id}
          interactive
          padding="md"
          onClick={() => navigate(stat.route)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              navigate(stat.route);
            }
          }}
          className="flex flex-col justify-between"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${stat.accentBg} ${stat.accentText}`}
              >
                {stat.icon}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-medium text-slate-600 dark:text-slate-300 truncate">
                  {stat.label}
                </p>
                <p className="text-xs text-slate-400 dark:text-slate-500 truncate">
                  {stat.context}
                </p>
              </div>
            </div>

            {stat.id === 'water-intake' ? (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onAddWater();
                }}
                title="Add 250 ml water (Demo)"
                aria-label="Add 250 ml water"
                className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-medium bg-sky-50 text-sky-700 hover:bg-sky-100 dark:bg-sky-950/60 dark:text-sky-300 dark:hover:bg-sky-900/60 transition-colors shrink-0 cursor-pointer"
              >
                <Plus className="w-3 h-3" />
                <span className="tabular-nums">250ml</span>
              </button>
            ) : (
              <ArrowUpRight className="w-4 h-4 text-slate-300 dark:text-slate-600 shrink-0 mt-0.5" />
            )}
          </div>

          <div className="mt-5">
            <div className="flex items-baseline gap-1.5">
              <span className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white tabular-nums">
                {stat.value}
              </span>
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums">
                {stat.unit}
              </span>
            </div>

            <div className="mt-3 h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-300 ${stat.barColor}`}
                style={{ width: `${stat.progressPercent}%` }}
              />
            </div>
          </div>
        </Card>
      ))}
    </section>
  );
}
