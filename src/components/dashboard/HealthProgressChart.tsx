import { useState } from 'react';
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { TrendingDown } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { MONTHLY_PROGRESS_DATA, WEEKLY_PROGRESS_DATA } from '../../data/dashboardMock';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui';

type TimeRange = 'weekly' | 'monthly';

export function HealthProgressChart() {
  const [range, setRange] = useState<TimeRange>('weekly');
  const { theme } = useTheme();

  const data = range === 'weekly' ? WEEKLY_PROGRESS_DATA : MONTHLY_PROGRESS_DATA;
  const isDark = theme === 'dark';

  const latestPoint = data[data.length - 1];
  const firstPoint = data[0];
  const weightDelta = (latestPoint.weightKg - firstPoint.weightKg).toFixed(1);

  return (
    <Card id="health-progress" className="h-full flex flex-col">
      <CardHeader className="flex-col sm:flex-row sm:items-center">
        <div>
          <CardTitle>Health Progress</CardTitle>
          <CardDescription>
            Wellness adherence & weight trajectory · Demo Data
          </CardDescription>
        </div>

        {/* Segmented Weekly / Monthly Filter */}
        <div
          role="tablist"
          aria-label="Progress timeframe"
          className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200/70 dark:border-slate-700/70 shrink-0 self-start sm:self-auto"
        >
          <button
            type="button"
            role="tab"
            aria-selected={range === 'weekly'}
            onClick={() => setRange('weekly')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer whitespace-nowrap ${
              range === 'weekly'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Weekly
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={range === 'monthly'}
            onClick={() => setRange('monthly')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer whitespace-nowrap ${
              range === 'monthly'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Monthly
          </button>
        </div>
      </CardHeader>

      <CardContent className="flex-1 flex flex-col justify-between gap-5">
        {/* Inline Summary Strip */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800/80">
          <div className="flex items-center gap-6">
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Wellness Score</p>
              <p className="font-display text-lg font-bold text-[#059669] dark:text-emerald-400 tabular-nums">
                {latestPoint.wellnessScore}%
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Weight Progress</p>
              <div className="flex items-center gap-2">
                <p className="font-display text-lg font-bold text-slate-900 dark:text-white tabular-nums">
                  {latestPoint.weightKg.toFixed(1)} kg
                </p>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-[#059669] dark:text-emerald-400 tabular-nums">
                  <TrendingDown className="w-3.5 h-3.5" aria-hidden="true" />
                  {weightDelta} kg
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-0.5 rounded-full bg-[#059669]" />
              <span>Wellness (%)</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-0.5 rounded-full bg-sky-500" />
              <span>Weight (kg)</span>
            </span>
          </div>
        </div>

        {/* Line Chart */}
        <div className="w-full h-[250px] min-w-0">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke={isDark ? '#1E293B' : '#E2E8F0'}
              />
              <XAxis
                dataKey="label"
                tickLine={false}
                axisLine={false}
                tick={{ fontSize: 12, fill: isDark ? '#94A3B8' : '#64748B' }}
                dy={8}
              />
              <YAxis
                yAxisId="left"
                domain={[60, 100]}
                tickLine={false}
                axisLine={false}
                tick={{ fontSize: 12, fill: isDark ? '#94A3B8' : '#64748B' }}
                unit="%"
              />
              <YAxis
                yAxisId="right"
                orientation="right"
                domain={[62, 66]}
                tickLine={false}
                axisLine={false}
                tick={{ fontSize: 12, fill: isDark ? '#94A3B8' : '#64748B' }}
                unit="kg"
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: isDark ? '#0F172A' : '#FFFFFF',
                  borderColor: isDark ? '#1E293B' : '#E2E8F0',
                  borderRadius: '12px',
                  boxShadow: '0 10px 25px -5px rgba(15, 23, 42, 0.12)',
                  fontSize: '12px',
                  color: isDark ? '#F8FAFC' : '#0F172A',
                }}
                formatter={(value, name) => {
                  if (name === 'wellnessScore') return [`${value}%`, 'Wellness Score'];
                  return [`${value} kg`, 'Weight'];
                }}
              />
              <Line
                yAxisId="left"
                type="monotone"
                dataKey="wellnessScore"
                stroke="#059669"
                strokeWidth={2.5}
                dot={{ r: 3.5, fill: '#059669', strokeWidth: 0 }}
                activeDot={{ r: 5.5, fill: '#059669', stroke: '#FFFFFF', strokeWidth: 2 }}
              />
              <Line
                yAxisId="right"
                type="monotone"
                dataKey="weightKg"
                stroke="#0EA5E9"
                strokeWidth={2.2}
                strokeDasharray="4 3"
                dot={{ r: 3, fill: '#0EA5E9', strokeWidth: 0 }}
                activeDot={{ r: 5, fill: '#0EA5E9', stroke: '#FFFFFF', strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
