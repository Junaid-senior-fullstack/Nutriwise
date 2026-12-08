import { useState } from 'react';
import { INITIAL_REMINDERS } from '../../data/dashboardMock';
import { AiAssistantPreview } from '../dashboard/AiAssistantPreview';
import { HealthProgressChart } from '../dashboard/HealthProgressChart';
import { HealthStatsGrid } from '../dashboard/HealthStatsGrid';
import { NutritionOverviewCard } from '../dashboard/NutritionOverviewCard';
import { QuickToolsGrid } from '../dashboard/QuickToolsGrid';
import { TodaysRemindersCard } from '../dashboard/TodaysRemindersCard';
import { WelcomeBanner } from '../dashboard/WelcomeBanner';

export function DashboardPage() {
  const [waterLiters, setWaterLiters] = useState<number>(1.8);
  const [reminders, setReminders] = useState(INITIAL_REMINDERS);

  const handleAddWater = () => {
    setWaterLiters((prev) => Math.min(4.0, Number((prev + 0.25).toFixed(2))));
  };

  const handleToggleReminder = (id: string) => {
    setReminders((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const handleExploreJourney = () => {
    const el = document.getElementById('health-progress');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* 1. Welcome Banner */}
      <WelcomeBanner onExploreJourney={handleExploreJourney} />

      {/* 2. Health Statistics Cards */}
      <HealthStatsGrid waterLiters={waterLiters} onAddWater={handleAddWater} />

      {/* 3 & 4. Health Progress Chart + Nutrition Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 min-w-0">
          <HealthProgressChart />
        </div>
        <div className="lg:col-span-5 min-w-0">
          <NutritionOverviewCard />
        </div>
      </div>

      {/* 5 & 6. AI Health Assistant Preview + Today's Reminders */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 min-w-0">
          <AiAssistantPreview />
        </div>
        <div className="lg:col-span-5 min-w-0">
          <TodaysRemindersCard
            reminders={reminders}
            onToggleReminder={handleToggleReminder}
          />
        </div>
      </div>

      {/* 7. Quick Tools */}
      <QuickToolsGrid />
    </div>
  );
}
