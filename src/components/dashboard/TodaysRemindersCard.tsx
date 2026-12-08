import { ArrowRight, Check, Dumbbell, Droplets, Utensils } from 'lucide-react';
import { useNavigation } from '../../context/NavigationContext';
import { DashboardReminder } from '../../data/dashboardMock';
import { Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../ui';

interface TodaysRemindersCardProps {
  reminders: DashboardReminder[];
  onToggleReminder: (id: string) => void;
}

function getReminderIcon(type: DashboardReminder['type']) {
  switch (type) {
    case 'water':
      return <Droplets className="w-4 h-4 text-sky-600 dark:text-sky-400" aria-hidden="true" />;
    case 'meal':
      return <Utensils className="w-4 h-4 text-[#059669] dark:text-emerald-400" aria-hidden="true" />;
    case 'exercise':
      return <Dumbbell className="w-4 h-4 text-amber-600 dark:text-amber-400" aria-hidden="true" />;
  }
}

export function TodaysRemindersCard({
  reminders,
  onToggleReminder,
}: TodaysRemindersCardProps) {
  const { navigate } = useNavigation();
  const completedCount = reminders.filter((r) => r.completed).length;

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <div>
          <CardTitle>Today&apos;s Reminders</CardTitle>
          <CardDescription>Daily schedule checklist · Demo Data</CardDescription>
        </div>
        <span className="text-xs font-medium text-[#059669] dark:text-emerald-400 tabular-nums shrink-0">
          {completedCount} of {reminders.length} done
        </span>
      </CardHeader>

      <CardContent className="flex-1 px-0 pb-2">
        <ul className="divide-y divide-slate-100 dark:divide-slate-800/80">
          {reminders.map((reminder) => (
            <li key={reminder.id}>
              <label className="px-6 py-4 flex items-start gap-3.5 hover:bg-slate-50/75 dark:hover:bg-slate-800/40 transition-colors cursor-pointer">
                <input
                  type="checkbox"
                  checked={reminder.completed}
                  onChange={() => onToggleReminder(reminder.id)}
                  className="sr-only"
                />
                <span
                  aria-hidden="true"
                  className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                    reminder.completed
                      ? 'bg-[#059669] border-[#059669] text-white'
                      : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-600'
                  }`}
                >
                  {reminder.completed && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
                </span>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 min-w-0">
                      {getReminderIcon(reminder.type)}
                      <span
                        className={`text-sm font-medium truncate transition-colors ${
                          reminder.completed
                            ? 'line-through text-slate-400 dark:text-slate-500'
                            : 'text-slate-900 dark:text-slate-100'
                        }`}
                      >
                        {reminder.title}
                      </span>
                    </span>
                    <span className="text-xs font-mono text-slate-400 dark:text-slate-500 tabular-nums shrink-0">
                      {reminder.time}
                    </span>
                  </div>
                  <p
                    className={`text-xs mt-1 leading-relaxed ${
                      reminder.completed
                        ? 'text-slate-400 dark:text-slate-500'
                        : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {reminder.detail}
                  </p>
                </div>
              </label>
            </li>
          ))}
        </ul>
      </CardContent>

      <CardFooter>
        <span className="text-xs text-slate-500 dark:text-slate-400">
          Tap any item to update status
        </span>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate('reminders')}
          rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
        >
          Manage Reminders
        </Button>
      </CardFooter>
    </Card>
  );
}
