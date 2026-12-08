import { useMemo, useState } from 'react';
import { Check, Clock, Dumbbell, Flame } from 'lucide-react';
import {
  ACTIVITY_LEVELS,
  EXERCISE_LIBRARY,
  FITNESS_GOALS,
  INITIAL_WEEKLY_SCHEDULE,
} from '../../data/healthToolsMock';
import {
  ActivityLevelId,
  FitnessGoalId,
  WeeklyWorkoutDay,
  WorkoutCategory,
} from '../../types/healthTools';
import { Badge, Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui';

const WORKOUT_CATEGORIES: WorkoutCategory[] = [
  'All',
  'Strength',
  'Cardio',
  'Mobility',
  'Core',
];

export function FitnessPlannerPage() {
  const [selectedGoal, setSelectedGoal] = useState<FitnessGoalId>('fat-loss');
  const [activityLevel, setActivityLevel] = useState<ActivityLevelId>('intermediate');
  const [selectedCategory, setSelectedCategory] = useState<WorkoutCategory>('All');
  const [schedules, setSchedules] = useState<Record<FitnessGoalId, WeeklyWorkoutDay[]>>(
    INITIAL_WEEKLY_SCHEDULE
  );
  const [completedExercises, setCompletedExercises] = useState<Record<string, boolean>>({});

  const activeSchedule = schedules[selectedGoal];

  const completedDaysCount = useMemo(
    () => activeSchedule.filter((d) => d.completed).length,
    [activeSchedule]
  );

  const weeklyActiveMinutes = useMemo(
    () => activeSchedule.reduce((sum, d) => sum + d.durationMin, 0),
    [activeSchedule]
  );

  const weeklyEstimatedKcal = useMemo(
    () => activeSchedule.reduce((sum, d) => sum + d.estimatedKcal, 0),
    [activeSchedule]
  );

  const filteredExercises = useMemo(() => {
    return EXERCISE_LIBRARY.filter((ex) => {
      const matchesCat =
        selectedCategory === 'All' || ex.category === selectedCategory;
      return matchesCat;
    });
  }, [selectedCategory]);

  const toggleDayCompleted = (dayName: string) => {
    setSchedules((prev) => ({
      ...prev,
      [selectedGoal]: prev[selectedGoal].map((item) =>
        item.day === dayName ? { ...item, completed: !item.completed } : item
      ),
    }));
  };

  const toggleExerciseCompleted = (id: string) => {
    setCompletedExercises((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-6">
      {/* Header + Summary */}
      <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 border-b border-slate-200/80 dark:border-slate-800">
        <div>
          <p className="text-xs font-medium text-[#059669] dark:text-emerald-400">
            Activity &amp; Recovery Workspace · Demo Schedule
          </p>
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white mt-1">
            Fitness Planner
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Coordinate fitness goals, weekly training sessions, and exercise selections.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs text-slate-600 dark:text-slate-300 tabular-nums">
          <div>
            <span className="text-slate-400 dark:text-slate-500">Weekly Volume: </span>
            <strong className="font-semibold text-slate-900 dark:text-white">
              {weeklyActiveMinutes} min
            </strong>
          </div>
          <div>
            <span className="text-slate-400 dark:text-slate-500">Est. Active Burn: </span>
            <strong className="font-semibold text-[#059669] dark:text-emerald-400">
              {weeklyEstimatedKcal.toLocaleString()} kcal
            </strong>
          </div>
          <div>
            <span className="text-slate-400 dark:text-slate-500">Completed: </span>
            <strong className="font-semibold text-slate-900 dark:text-white">
              {completedDaysCount} / 7 days
            </strong>
          </div>
        </div>
      </section>

      {/* Fitness Goals + Activity Level */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 space-y-3">
          <p className="text-xs font-semibold tracking-wider text-slate-400 dark:text-slate-500">
            Fitness Goals
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {FITNESS_GOALS.map((goal) => {
              const isSelected = selectedGoal === goal.id;
              return (
                <button
                  key={goal.id}
                  type="button"
                  onClick={() => setSelectedGoal(goal.id)}
                  className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-emerald-50/75 dark:bg-emerald-950/45 border-[#059669] dark:border-emerald-500'
                      : 'bg-white dark:bg-slate-900 border-slate-200/85 dark:border-slate-800 hover:border-emerald-300'
                  }`}
                >
                  <p className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                    {goal.title}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                    {goal.summary}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-4 space-y-3">
          <p className="text-xs font-semibold tracking-wider text-slate-400 dark:text-slate-500">
            Activity Level
          </p>
          <Card padding="sm" className="space-y-2">
            {ACTIVITY_LEVELS.map((level) => {
              const isSelected = activityLevel === level.id;
              return (
                <button
                  key={level.id}
                  type="button"
                  onClick={() => setActivityLevel(level.id)}
                  className={`w-full px-3.5 py-2.5 rounded-xl text-left flex items-center justify-between transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-emerald-50 dark:bg-emerald-950/60 text-[#065F46] dark:text-emerald-300'
                      : 'hover:bg-slate-50 dark:hover:bg-slate-800/60 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <div>
                    <p className="text-sm font-medium">{level.label}</p>
                    <p className="text-xs opacity-80">{level.weeklyTarget}</p>
                  </div>
                  {isSelected && <Check className="w-4 h-4 text-[#059669] shrink-0" />}
                </button>
              );
            })}
          </Card>
        </div>
      </div>

      {/* Weekly Workout Schedule */}
      <Card>
        <CardHeader>
          <div>
            <CardTitle>Weekly Workout Schedule</CardTitle>
            <CardDescription>
              Tap any day to mark your planned session complete · Demo Schedule
            </CardDescription>
          </div>
          <Badge variant="emerald">
            {ACTIVITY_LEVELS.find((a) => a.id === activityLevel)?.label} Cadence
          </Badge>
        </CardHeader>

        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-3">
            {activeSchedule.map((item) => (
              <button
                key={item.day}
                type="button"
                onClick={() => toggleDayCompleted(item.day)}
                className={`p-3.5 rounded-xl border text-left flex flex-col justify-between gap-3 transition-all cursor-pointer ${
                  item.completed
                    ? 'bg-emerald-50/75 dark:bg-emerald-950/45 border-[#059669]/60 dark:border-emerald-700'
                    : 'bg-slate-50/70 dark:bg-slate-800/45 border-slate-200/80 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-xs font-semibold text-slate-900 dark:text-white">
                    {item.shortDay}
                  </span>
                  <span
                    className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 ${
                      item.completed
                        ? 'bg-[#059669] border-[#059669] text-white'
                        : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-600'
                    }`}
                  >
                    {item.completed && <Check className="w-3 h-3 stroke-[2.5]" />}
                  </span>
                </div>

                <div>
                  <p className="text-[11px] font-medium text-[#059669] dark:text-emerald-400">
                    {item.category}
                  </p>
                  <p className="text-xs font-semibold text-slate-900 dark:text-slate-100 mt-0.5 leading-snug">
                    {item.focus}
                  </p>
                </div>

                <div className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums pt-2 border-t border-slate-200/60 dark:border-slate-700/60">
                  {item.durationMin > 0
                    ? `${item.durationMin} min · ~${item.estimatedKcal} kcal`
                    : 'Recovery'}
                </div>
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Workout Categories & Exercise Cards */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
              Exercise Cards
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Filter by workout category and track completed exercises.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {WORKOUT_CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#059669] text-white'
                      : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredExercises.map((ex) => {
            const isDone = Boolean(completedExercises[ex.id]);
            return (
              <Card key={ex.id} padding="md" className="flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="w-9 h-9 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-[#059669] dark:text-emerald-400 flex items-center justify-center shrink-0">
                      <Dumbbell className="w-4 h-4" />
                    </div>
                    <Badge
                      variant={
                        ex.intensity === 'Vigorous'
                          ? 'amber'
                          : ex.intensity === 'Moderate'
                          ? 'emerald'
                          : 'neutral'
                      }
                    >
                      {ex.category} · {ex.intensity}
                    </Badge>
                  </div>

                  <h4 className="font-display text-base font-semibold text-slate-900 dark:text-white mt-3.5">
                    {ex.name}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    Target: {ex.targetArea}
                  </p>
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-200 mt-2">
                    {ex.prescription}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {ex.durationMin}m
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Flame className="w-3.5 h-3.5" />
                      {ex.estimatedKcal} kcal
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleExerciseCompleted(ex.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                      isDone
                        ? 'bg-emerald-50 text-[#065F46] dark:bg-emerald-950/60 dark:text-emerald-300'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>{isDone ? 'Completed' : 'Mark Done'}</span>
                  </button>
                </div>
              </Card>
            );
          })}
        </div>
      </section>
    </div>
  );
}
