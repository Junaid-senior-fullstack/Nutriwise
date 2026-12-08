import React, { useMemo, useState } from 'react';
import {
  Check,
  Droplets,
  Dumbbell,
  Plus,
  Trash2,
  Utensils,
} from 'lucide-react';
import { INITIAL_HEALTH_REMINDERS } from '../../data/healthToolsMock';
import { HealthReminderItem, ReminderCategory } from '../../types/healthTools';
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  ConfirmDialog,
  Input,
} from '../ui';

const CATEGORY_TABS: Array<{ id: 'all' | ReminderCategory; label: string }> = [
  { id: 'all', label: 'All Reminders' },
  { id: 'water', label: 'Water' },
  { id: 'meal', label: 'Meals' },
  { id: 'exercise', label: 'Exercise' },
];

function getCategoryMeta(category: ReminderCategory) {
  switch (category) {
    case 'water':
      return {
        label: 'Water',
        icon: <Droplets className="w-4 h-4 text-sky-600 dark:text-sky-400" />,
        bg: 'bg-sky-50 dark:bg-sky-950/50',
      };
    case 'meal':
      return {
        label: 'Meal',
        icon: <Utensils className="w-4 h-4 text-[#059669] dark:text-emerald-400" />,
        bg: 'bg-emerald-50 dark:bg-emerald-950/50',
      };
    case 'exercise':
      return {
        label: 'Exercise',
        icon: <Dumbbell className="w-4 h-4 text-amber-600 dark:text-amber-400" />,
        bg: 'bg-amber-50 dark:bg-amber-950/50',
      };
  }
}

export function RemindersPage() {
  const [reminders, setReminders] = useState<HealthReminderItem[]>(
    INITIAL_HEALTH_REMINDERS
  );
  const [filter, setFilter] = useState<'all' | ReminderCategory>('all');

  // Custom Reminder Form State
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<ReminderCategory>('water');
  const [time, setTime] = useState('4:00 PM');
  const [cadence, setCadence] = useState<'Daily' | 'Weekdays' | 'Custom'>('Daily');
  const [note, setNote] = useState('');
  const [formError, setFormError] = useState('');
  const [pendingDelete, setPendingDelete] = useState<HealthReminderItem | null>(null);

  const filteredReminders = useMemo(() => {
    if (filter === 'all') return reminders;
    return reminders.filter((item) => item.category === filter);
  }, [reminders, filter]);

  const completedCount = useMemo(
    () => reminders.filter((item) => item.completed).length,
    [reminders]
  );

  const handleToggleCompleted = (id: string) => {
    setReminders((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const handleDeleteReminder = (id: string) => {
    setReminders((prev) => prev.filter((item) => item.id !== id));
  };

  const handleCreateReminder = (event: React.FormEvent) => {
    event.preventDefault();
    if (!title.trim()) {
      setFormError('Please enter a reminder title.');
      return;
    }

    const newItem: HealthReminderItem = {
      id: `hr-${Date.now()}`,
      category,
      title: title.trim(),
      time: time.trim() || '12:00 PM',
      cadence,
      note: note.trim() || 'Custom daily wellness reminder.',
      completed: false,
    };

    setReminders((prev) => [newItem, ...prev]);
    setTitle('');
    setNote('');
    setFormError('');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-slate-200/80 dark:border-slate-800">
        <div>
          <p className="text-xs font-medium text-[#059669] dark:text-emerald-400">
            Habit &amp; Hydration Schedule · Demo Data
          </p>
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white mt-1">
            Health Reminders
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Manage water, meal, and exercise reminders or create custom daily prompts.
          </p>
        </div>

        <Badge variant="emerald">
          {completedCount} of {reminders.length} completed today
        </Badge>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Reminders List */}
        <Card className="lg:col-span-7">
          <CardHeader className="flex-col sm:flex-row sm:items-center border-b border-slate-100 dark:border-slate-800/80 pb-4">
            <div>
              <CardTitle>Scheduled Reminders</CardTitle>
              <CardDescription>
                Check off completed items to track today&apos;s routine.
              </CardDescription>
            </div>

            <div className="flex flex-wrap gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-800/80 self-start sm:self-auto">
              {CATEGORY_TABS.map((tab) => {
                const isSelected = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFilter(tab.id)}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </CardHeader>

          <CardContent className="px-0 pb-2">
            {filteredReminders.length > 0 ? (
              <ul className="divide-y divide-slate-100 dark:divide-slate-800/80">
                {filteredReminders.map((item) => {
                  const meta = getCategoryMeta(item.category);
                  return (
                    <li
                      key={item.id}
                      className="px-6 py-4 flex items-start justify-between gap-4 hover:bg-slate-50/70 dark:hover:bg-slate-800/35 transition-colors"
                    >
                      <label className="flex items-start gap-3.5 flex-1 min-w-0 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={item.completed}
                          onChange={() => handleToggleCompleted(item.id)}
                          className="sr-only"
                        />
                        <span
                          aria-hidden="true"
                          className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                            item.completed
                              ? 'bg-[#059669] border-[#059669] text-white'
                              : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-600'
                          }`}
                        >
                          {item.completed && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
                        </span>

                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`w-6 h-6 rounded-lg inline-flex items-center justify-center shrink-0 ${meta.bg}`}
                            >
                              {meta.icon}
                            </span>
                            <span
                              className={`text-sm font-medium ${
                                item.completed
                                  ? 'line-through text-slate-400 dark:text-slate-500'
                                  : 'text-slate-900 dark:text-white'
                              }`}
                            >
                              {item.title}
                            </span>
                          </div>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                            {item.note}
                          </p>
                          <div className="flex items-center gap-2 text-[11px] text-slate-400 dark:text-slate-500 mt-1.5 tabular-nums">
                            <span className="font-mono">{item.time}</span>
                            <span aria-hidden="true">·</span>
                            <span>{meta.label}</span>
                            <span aria-hidden="true">·</span>
                            <span>{item.cadence}</span>
                          </div>
                        </div>
                      </label>

                      <button
                        type="button"
                        onClick={() => setPendingDelete(item)}
                        aria-label={`Delete ${item.title}`}
                        className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:text-rose-400 dark:hover:bg-rose-950/40 transition-colors cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <div className="px-6 py-10 text-center">
                <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
                  No reminders in this category
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Create a custom reminder using the form on the right.
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Right: Custom Reminder Creation */}
        <Card className="lg:col-span-5">
          <CardHeader>
            <div>
              <CardTitle>Create Custom Reminder</CardTitle>
              <CardDescription>
                Add a hydration, meal, or exercise prompt to your daily list.
              </CardDescription>
            </div>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleCreateReminder} className="space-y-4">
              <Input
                label="Reminder Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Post-Lunch Herbal Tea & Water"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="rem-category"
                    className="text-xs font-medium text-slate-700 dark:text-slate-300"
                  >
                    Category
                  </label>
                  <select
                    id="rem-category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value as ReminderCategory)}
                    className="h-10 px-3 rounded-xl bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-[#059669]"
                  >
                    <option value="water">Water Reminder</option>
                    <option value="meal">Meal Reminder</option>
                    <option value="exercise">Exercise Reminder</option>
                  </select>
                </div>

                <Input
                  label="Time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  placeholder="4:00 PM"
                  className="font-mono tabular-nums"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="rem-cadence"
                  className="text-xs font-medium text-slate-700 dark:text-slate-300"
                >
                  Frequency
                </label>
                <select
                  id="rem-cadence"
                  value={cadence}
                  onChange={(e) =>
                    setCadence(e.target.value as 'Daily' | 'Weekdays' | 'Custom')
                  }
                  className="h-10 px-3 rounded-xl bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-[#059669]"
                >
                  <option value="Daily">Daily</option>
                  <option value="Weekdays">Weekdays</option>
                  <option value="Custom">Custom</option>
                </select>
              </div>

              <Input
                label="Notes (optional)"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="e.g., 250 ml glass with lemon"
              />

              {formError && (
                <p className="text-xs text-rose-600 dark:text-rose-400">{formError}</p>
              )}

              <Button
                type="submit"
                variant="primary"
                className="w-full"
                leftIcon={<Plus className="w-4 h-4" />}
              >
                Add Reminder
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>

      <ConfirmDialog
        open={Boolean(pendingDelete)}
        title="Delete reminder?"
        description={
          pendingDelete
            ? `Remove "${pendingDelete.title}" (${pendingDelete.time}) from your schedule?`
            : ''
        }
        confirmLabel="Delete Reminder"
        onConfirm={() => {
          if (pendingDelete) {
            handleDeleteReminder(pendingDelete.id);
          }
          setPendingDelete(null);
        }}
        onCancel={() => setPendingDelete(null)}
      />
    </div>
  );
}
