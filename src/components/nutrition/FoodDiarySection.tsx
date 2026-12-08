import React, { useMemo, useState } from 'react';
import { Pencil, Plus, Search, Trash2, X } from 'lucide-react';
import { useNutrition } from '../../context/NutritionContext';
import { MEAL_CATEGORY_META } from '../../data/nutritionMock';
import { FoodDiaryEntry, MealCategory } from '../../types/nutrition';
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  ConfirmDialog,
  Input,
} from '../ui';

const MEAL_ORDER: MealCategory[] = ['breakfast', 'lunch', 'dinner', 'snacks'];

interface EntryDraft {
  meal: MealCategory;
  name: string;
  serving: string;
  calories: string;
  protein: string;
  carbs: string;
  fat: string;
  fiber: string;
}

const EMPTY_DRAFT: EntryDraft = {
  meal: 'breakfast',
  name: '',
  serving: '1 serving',
  calories: '',
  protein: '',
  carbs: '',
  fat: '',
  fiber: '0',
};

export function FoodDiarySection() {
  const { entries, totals, targets, addEntry, updateEntry, deleteEntry } = useNutrition();

  const [searchQuery, setSearchQuery] = useState('');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState<EntryDraft>(EMPTY_DRAFT);
  const [formError, setFormError] = useState('');
  const [pendingDelete, setPendingDelete] = useState<FoodDiaryEntry | null>(null);

  const filteredEntries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return entries;
    return entries.filter(
      (entry) =>
        entry.name.toLowerCase().includes(q) ||
        entry.serving.toLowerCase().includes(q)
    );
  }, [entries, searchQuery]);

  const openAddForm = (meal: MealCategory) => {
    setEditingId(null);
    setDraft({ ...EMPTY_DRAFT, meal });
    setFormError('');
    setIsFormOpen(true);
  };

  const openEditForm = (entry: FoodDiaryEntry) => {
    setEditingId(entry.id);
    setDraft({
      meal: entry.meal,
      name: entry.name,
      serving: entry.serving,
      calories: String(entry.calories),
      protein: String(entry.protein),
      carbs: String(entry.carbs),
      fat: String(entry.fat),
      fiber: String(entry.fiber),
    });
    setFormError('');
    setIsFormOpen(true);
  };

  const handleSave = (event: React.FormEvent) => {
    event.preventDefault();
    const calories = Number(draft.calories);
    if (!draft.name.trim()) {
      setFormError('Please enter a food or meal name.');
      return;
    }
    if (Number.isNaN(calories) || calories < 0) {
      setFormError('Please enter a valid calorie estimate.');
      return;
    }

    const payload: Omit<FoodDiaryEntry, 'id'> = {
      meal: draft.meal,
      name: draft.name.trim(),
      serving: draft.serving.trim() || '1 serving',
      calories: Math.round(calories),
      protein: Math.max(0, Math.round(Number(draft.protein) || 0)),
      carbs: Math.max(0, Math.round(Number(draft.carbs) || 0)),
      fat: Math.max(0, Math.round(Number(draft.fat) || 0)),
      fiber: Math.max(0, Math.round(Number(draft.fiber) || 0)),
    };

    if (editingId) {
      updateEntry(editingId, payload);
    } else {
      addEntry(payload);
    }

    setIsFormOpen(false);
    setEditingId(null);
    setDraft(EMPTY_DRAFT);
  };

  return (
    <div className="space-y-6">
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search
            className="w-4 h-4 text-slate-400 pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter logged foods..."
            aria-label="Filter food diary entries"
            className="w-full h-10 pl-10 pr-3.5 rounded-xl bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-[#059669] focus:ring-2 focus:ring-[#059669]/20"
          />
        </div>

        <div className="flex items-center gap-4">
          <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            Total:{' '}
            <strong className="font-semibold text-slate-900 dark:text-white">
              {totals.calories.toLocaleString()}
            </strong>{' '}
            / {targets.calories.toLocaleString()} kcal
          </span>
          <Button
            variant="primary"
            size="md"
            onClick={() => openAddForm('breakfast')}
            leftIcon={<Plus className="w-4 h-4" />}
          >
            Add Food
          </Button>
        </div>
      </div>

      {/* Add / Edit Form Card */}
      {isFormOpen && (
        <Card>
          <CardHeader className="border-b border-slate-100 dark:border-slate-800 pb-4">
            <div>
              <CardTitle>
                {editingId ? 'Edit Food Entry' : 'Log New Food Entry'}
              </CardTitle>
              <CardDescription>
                Enter estimated calories and macronutrients for your daily diary.
              </CardDescription>
            </div>
            <button
              type="button"
              onClick={() => setIsFormOpen(false)}
              aria-label="Close food form"
              className="w-9 h-9 rounded-lg inline-flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </CardHeader>

          <CardContent className="pt-5">
            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="diary-meal-select"
                    className="text-xs font-medium text-slate-700 dark:text-slate-300"
                  >
                    Meal Category
                  </label>
                  <select
                    id="diary-meal-select"
                    value={draft.meal}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        meal: e.target.value as MealCategory,
                      }))
                    }
                    className="h-10 px-3 rounded-xl bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-[#059669]"
                  >
                    {MEAL_ORDER.map((m) => (
                      <option key={m} value={m}>
                        {MEAL_CATEGORY_META[m].label}
                      </option>
                    ))}
                  </select>
                </div>

                <Input
                  label="Food or Meal Name"
                  value={draft.name}
                  onChange={(e) =>
                    setDraft((prev) => ({ ...prev, name: e.target.value }))
                  }
                  placeholder="e.g., Avocado Egg Toast"
                  containerClassName="sm:col-span-2"
                />

                <Input
                  label="Serving Size"
                  value={draft.serving}
                  onChange={(e) =>
                    setDraft((prev) => ({ ...prev, serving: e.target.value }))
                  }
                  placeholder="e.g., 1 bowl (300 g)"
                />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
                <Input
                  label="Calories (kcal)"
                  type="number"
                  min={0}
                  className="tabular-nums font-mono"
                  value={draft.calories}
                  onChange={(e) =>
                    setDraft((prev) => ({ ...prev, calories: e.target.value }))
                  }
                  placeholder="350"
                />
                <Input
                  label="Protein (g)"
                  type="number"
                  min={0}
                  className="tabular-nums font-mono"
                  value={draft.protein}
                  onChange={(e) =>
                    setDraft((prev) => ({ ...prev, protein: e.target.value }))
                  }
                  placeholder="20"
                />
                <Input
                  label="Carbs (g)"
                  type="number"
                  min={0}
                  className="tabular-nums font-mono"
                  value={draft.carbs}
                  onChange={(e) =>
                    setDraft((prev) => ({ ...prev, carbs: e.target.value }))
                  }
                  placeholder="35"
                />
                <Input
                  label="Fat (g)"
                  type="number"
                  min={0}
                  className="tabular-nums font-mono"
                  value={draft.fat}
                  onChange={(e) =>
                    setDraft((prev) => ({ ...prev, fat: e.target.value }))
                  }
                  placeholder="14"
                />
                <Input
                  label="Fiber (g)"
                  type="number"
                  min={0}
                  className="tabular-nums font-mono"
                  value={draft.fiber}
                  onChange={(e) =>
                    setDraft((prev) => ({ ...prev, fiber: e.target.value }))
                  }
                  placeholder="6"
                />
              </div>

              {formError && (
                <p className="text-xs text-rose-600 dark:text-rose-400">{formError}</p>
              )}

              <div className="flex items-center justify-end gap-2.5 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setIsFormOpen(false)}
                >
                  Cancel
                </Button>
                <Button type="submit" variant="primary" size="sm">
                  {editingId ? 'Save Changes' : 'Add to Diary'}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Four Meal Category Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {MEAL_ORDER.map((mealKey) => {
          const meta = MEAL_CATEGORY_META[mealKey];
          const mealEntries = filteredEntries.filter((e) => e.meal === mealKey);
          const subtotal = mealEntries.reduce((acc, item) => acc + item.calories, 0);

          return (
            <Card key={mealKey} className="flex flex-col">
              <CardHeader className="border-b border-slate-100 dark:border-slate-800/80 pb-4">
                <div>
                  <div className="flex items-center gap-2.5">
                    <CardTitle>{meta.label}</CardTitle>
                    <span className="text-xs font-mono font-semibold text-[#059669] dark:text-emerald-400 tabular-nums">
                      {subtotal} kcal
                    </span>
                  </div>
                  <CardDescription>
                    Suggested range: {meta.recommendedRange}
                  </CardDescription>
                </div>

                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => openAddForm(mealKey)}
                  leftIcon={<Plus className="w-3.5 h-3.5" />}
                >
                  Add
                </Button>
              </CardHeader>

              <CardContent className="px-0 pb-2 flex-1">
                {mealEntries.length > 0 ? (
                  <ul className="divide-y divide-slate-100 dark:divide-slate-800/80">
                    {mealEntries.map((entry) => (
                      <li
                        key={entry.id}
                        className="px-6 py-3.5 flex items-center justify-between gap-4 hover:bg-slate-50/70 dark:hover:bg-slate-800/35 transition-colors"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
                            {entry.name}
                          </p>
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
                            <span>{entry.serving}</span>
                            <span aria-hidden="true">·</span>
                            <span>P {entry.protein}g</span>
                            <span>C {entry.carbs}g</span>
                            <span>F {entry.fat}g</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <span className="font-mono text-sm font-semibold text-slate-900 dark:text-white tabular-nums mr-1">
                            {entry.calories} kcal
                          </span>
                          <button
                            type="button"
                            onClick={() => openEditForm(entry)}
                            aria-label={`Edit ${entry.name}`}
                            className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-slate-400 hover:text-slate-800 hover:bg-slate-100 dark:hover:text-white dark:hover:bg-slate-800 transition-colors cursor-pointer"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setPendingDelete(entry)}
                            aria-label={`Delete ${entry.name}`}
                            className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:text-rose-400 dark:hover:bg-rose-950/40 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="px-6 py-8 text-center">
                    <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
                      {searchQuery.trim()
                        ? `No ${meta.label.toLowerCase()} entries match "${searchQuery}"`
                        : `No ${meta.label.toLowerCase()} entries logged`}
                    </p>
                    <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
                      {searchQuery.trim()
                        ? 'Try clearing your search filter.'
                        : 'Click Add to log a sample meal or snack.'}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      <ConfirmDialog
        open={Boolean(pendingDelete)}
        title="Delete food diary entry?"
        description={
          pendingDelete
            ? `Remove "${pendingDelete.name}" (${pendingDelete.calories} kcal) from today's Food Diary?`
            : ''
        }
        confirmLabel="Delete Entry"
        onConfirm={() => {
          if (pendingDelete) {
            deleteEntry(pendingDelete.id);
          }
          setPendingDelete(null);
        }}
        onCancel={() => setPendingDelete(null)}
      />
    </div>
  );
}
