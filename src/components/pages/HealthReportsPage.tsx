import { useState } from 'react';
import { BarChart3, FileText } from 'lucide-react';
import { HealthAnalyticsSection } from '../reports/HealthAnalyticsSection';
import { ReportsManagerSection } from '../reports/ReportsManagerSection';

type ReportsTab = 'reports' | 'analytics';

export function HealthReportsPage() {
  const [activeTab, setActiveTab] = useState<ReportsTab>('reports');

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-slate-200/80 dark:border-slate-800">
        <div>
          <p className="text-xs font-medium text-[#059669] dark:text-emerald-400">
            Clinical Records &amp; Longitudinal Insights · Demo Workspace
          </p>
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white mt-1">
            Health Reports &amp; Analytics
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Manage PDF or image reports, review sample explanation previews, and inspect
            multi-range health charts.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Health Reports sections"
          className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200/70 dark:border-slate-700/70 self-start sm:self-auto"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'reports'}
            onClick={() => setActiveTab('reports')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'reports'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <FileText
              className={`w-4 h-4 ${
                activeTab === 'reports' ? 'text-[#059669] dark:text-emerald-400' : ''
              }`}
            />
            <span>Reports &amp; Preview</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'analytics'}
            onClick={() => setActiveTab('analytics')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'analytics'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <BarChart3
              className={`w-4 h-4 ${
                activeTab === 'analytics' ? 'text-[#059669] dark:text-emerald-400' : ''
              }`}
            />
            <span>Health Analytics</span>
          </button>
        </div>
      </section>

      {activeTab === 'reports' ? (
        <ReportsManagerSection />
      ) : (
        <HealthAnalyticsSection />
      )}
    </div>
  );
}
