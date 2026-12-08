import { useState } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useTheme } from '../../context/ThemeContext';
import { ANALYTICS_DATASETS } from '../../data/reportsMock';
import { AnalyticsRange } from '../../types/reports';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui';

const DATE_FILTER_OPTIONS: Array<{ id: AnalyticsRange; label: string }> = [
  { id: 'weekly', label: 'Weekly' },
  { id: 'monthly', label: 'Monthly' },
  { id: 'three-months', label: 'Three Months' },
  { id: 'yearly', label: 'Yearly' },
];

export function HealthAnalyticsSection() {
  const [range, setRange] = useState<AnalyticsRange>('weekly');
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const data = ANALYTICS_DATASETS[range];

  const gridStroke = isDark ? '#1E293B' : '#E2E8F0';
  const tickColor = isDark ? '#94A3B8' : '#64748B';
  const tooltipStyle = {
    backgroundColor: isDark ? '#0F172A' : '#FFFFFF',
    borderColor: isDark ? '#1E293B' : '#E2E8F0',
    borderRadius: '12px',
    fontSize: '12px',
    color: isDark ? '#F8FAFC' : '#0F172A',
  };

  return (
    <div className="space-y-6">
      {/* Date Filter Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
            Longitudinal Health Analytics
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Multi-metric biometric, nutrition, activity, and hydration trends · Demo Data
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Analytics date range filter"
          className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200/70 dark:border-slate-700/70 self-start sm:self-auto"
        >
          {DATE_FILTER_OPTIONS.map((opt) => {
            const isActive = range === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setRange(opt.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 6 Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 1. Weight History Chart */}
        <Card className="min-w-0">
          <CardHeader>
            <div>
              <CardTitle>Weight History</CardTitle>
              <CardDescription>Body weight trajectory (kg) · Demo Data</CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-64 w-full min-w-0">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridStroke} />
                  <XAxis dataKey="label" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: tickColor }} />
                  <YAxis domain={['dataMin - 1', 'dataMax + 1']} tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: tickColor }} unit="kg" />
                  <Tooltip contentStyle={tooltipStyle} formatter={(v) => [`${v} kg`, 'Weight']} />
                  <Area type="monotone" dataKey="weightKg" stroke="#059669" fill="#059669" fillOpacity={0.14} strokeWidth={2.4} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* 2. Calorie Consumption Chart */}
        <Card className="min-w-0">
          <CardHeader>
            <div>
              <CardTitle>Calorie Consumption</CardTitle>
              <CardDescription>Intake vs target line (kcal) · Demo Data</CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-64 w-full min-w-0">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data} margin={{ top: 8, right: 8, left: -8, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridStroke} />
                  <XAxis dataKey="label" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: tickColor }} />
                  <YAxis domain={[0, 2600]} tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: tickColor }} />
                  <ReferenceLine y={2100} stroke="#065F46" strokeDasharray="4 4" />
                  <Tooltip contentStyle={tooltipStyle} formatter={(v) => [`${v} kcal`, 'Calories']} />
                  <Bar dataKey="calories" fill="#059669" radius={[6, 6, 0, 0]} maxBarSize={34} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* 3. Nutrition Progress */}
        <Card className="min-w-0">
          <CardHeader>
            <div>
              <CardTitle>Nutrition Progress</CardTitle>
              <CardDescription>Adherence score (%) &amp; protein (g) · Demo Data</CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-64 w-full min-w-0">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridStroke} />
                  <XAxis dataKey="label" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: tickColor }} />
                  <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: tickColor }} />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Line type="monotone" dataKey="nutritionScore" name="Adherence (%)" stroke="#059669" strokeWidth={2.4} dot={{ r: 3 }} />
                  <Line type="monotone" dataKey="proteinGrams" name="Protein (g)" stroke="#0284C7" strokeWidth={2.2} dot={{ r: 3 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* 4. Weekly Activity */}
        <Card className="min-w-0">
          <CardHeader>
            <div>
              <CardTitle>Activity Volume</CardTitle>
              <CardDescription>Active exercise minutes · Demo Data</CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-64 w-full min-w-0">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridStroke} />
                  <XAxis dataKey="label" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: tickColor }} />
                  <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: tickColor }} unit="m" />
                  <Tooltip contentStyle={tooltipStyle} formatter={(v) => [`${v} min`, 'Active Time']} />
                  <Bar dataKey="activityMinutes" fill="#D97706" radius={[6, 6, 0, 0]} maxBarSize={34} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* 5. Water Intake History */}
        <Card className="min-w-0">
          <CardHeader>
            <div>
              <CardTitle>Water Intake History</CardTitle>
              <CardDescription>Average daily hydration (L) vs 2.5 L goal · Demo Data</CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-64 w-full min-w-0">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridStroke} />
                  <XAxis dataKey="label" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: tickColor }} />
                  <YAxis domain={[0, 3.2]} tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: tickColor }} unit="L" />
                  <ReferenceLine y={2.5} stroke="#0284C7" strokeDasharray="4 4" />
                  <Tooltip contentStyle={tooltipStyle} formatter={(v) => [`${v} L`, 'Water Intake']} />
                  <Bar dataKey="waterLiters" fill="#0EA5E9" radius={[6, 6, 0, 0]} maxBarSize={34} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* 6. Monthly Health Trends */}
        <Card className="min-w-0">
          <CardHeader>
            <div>
              <CardTitle>Overall Health Trends</CardTitle>
              <CardDescription>Wellness index (%) &amp; resting HR (bpm) · Demo Data</CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-64 w-full min-w-0">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridStroke} />
                  <XAxis dataKey="label" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: tickColor }} />
                  <YAxis domain={[55, 100]} tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: tickColor }} />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Line type="monotone" dataKey="wellnessTrend" name="Wellness Index (%)" stroke="#059669" strokeWidth={2.5} dot={{ r: 3 }} />
                  <Line type="monotone" dataKey="restingHr" name="Resting HR (bpm)" stroke="#E11D48" strokeWidth={2.1} strokeDasharray="4 3" dot={{ r: 3 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
