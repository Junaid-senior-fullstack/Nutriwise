import { useState } from 'react';
import { CalendarRange, PieChart, ScanLine, TrendingUp, UtensilsCrossed } from 'lucide-react';
import { useNavigation } from '../../context/NavigationContext';
import { FoodDiarySection } from '../nutrition/FoodDiarySection';
import { NutritionInsightsSection } from '../nutrition/NutritionInsightsSection';
import { NutritionOverviewSection } from '../nutrition/NutritionOverviewSection';
import { Button } from '../ui';

type NutritionTab = 'overview' | 'diary' | 'insights';

export function NutritionPage() {
  const [activeTab, setActiveTab] = useState<NutritionTab>('overview');
  const { navigate } = useNavigation();

  const tabs: Array<{ id: NutritionTab; label: string; icon: React.ReactNode }> = [
    {
      id: 'overview',
      label: 'Nutrition Overview',
      icon: <PieChart className="w-4 h-4" aria-hidden="true" />,
    },
    {
      id: 'diary',
      label: 'Food Diary',
      icon: <UtensilsCrossed className="w-4 h-4" aria-hidden="true" />,
    },
    {
      id: 'insights',
      label: 'Nutrition Insights',
      icon: <TrendingUp className="w-4 h-4" aria-hidden="true" />,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header + Cross-Module Actions */}
      <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 border-b border-slate-200/80 dark:border-slate-800">
        <div>
          <p className="text-xs font-medium text-[#059669] dark:text-emerald-400">
            Nutrition Workspace · Sample Demo Log
          </p>
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white mt-1">
            Nutrition &amp; Food Diary
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Monitor calorie targets, manage daily meals, and review macro trends.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigate('diet-planner')}
            leftIcon={<CalendarRange className="w-4 h-4" />}
          >
            Diet Planner
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={() => navigate('food-scanner')}
            leftIcon={<ScanLine className="w-4 h-4" />}
          >
            Food Scanner
          </Button>
        </div>
      </section>

      {/* Segmented Sub-Navigation */}
      <div
        role="tablist"
        aria-label="Nutrition sections"
        className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200/70 dark:border-slate-700/70"
      >
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all cursor-pointer whitespace-nowrap ${
                isActive
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <span className={isActive ? 'text-[#059669] dark:text-emerald-400' : ''}>
                {tab.icon}
              </span>
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Active Section */}
      {activeTab === 'overview' && (
        <NutritionOverviewSection onOpenDiary={() => setActiveTab('diary')} />
      )}
      {activeTab === 'diary' && <FoodDiarySection />}
      {activeTab === 'insights' && <NutritionInsightsSection />}
    </div>
  );
}
