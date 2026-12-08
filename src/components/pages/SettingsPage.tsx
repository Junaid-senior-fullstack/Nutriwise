import React, { useEffect, useState } from 'react';
import { Check, Eye, EyeOff, KeyRound, Moon, RotateCcw, Sun } from 'lucide-react';
import { useNutrition } from '../../context/NutritionContext';
import { useTheme } from '../../context/ThemeContext';
import { INITIAL_MACRO_TARGETS } from '../../data/nutritionMock';
import {
  getEnvGeminiApiKey,
  getStoredGeminiApiKey,
  setStoredGeminiApiKey,
} from '../../services/geminiClient';
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  ConfirmDialog,
  Input,
} from '../ui';

export function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const { targets, setTargets } = useNutrition();

  const [displayName, setDisplayName] = useState('Elena Rostova');
  const [unitSystem, setUnitSystem] = useState<'metric' | 'imperial'>('metric');
  const [hydrationAlerts, setHydrationAlerts] = useState(true);
  const [mealAlerts, setMealAlerts] = useState(true);
  const [weeklyDigest, setWeeklyDigest] = useState(true);

  const [calories, setCalories] = useState(String(targets.calories));
  const [protein, setProtein] = useState(String(targets.protein));
  const [carbs, setCarbs] = useState(String(targets.carbs));
  const [fat, setFat] = useState(String(targets.fat));

  const [formError, setFormError] = useState('');
  const [savedBanner, setSavedBanner] = useState(false);
  const [isResetDialogOpen, setIsResetDialogOpen] = useState(false);

  const [apiKeyInput, setApiKeyInput] = useState(() => getStoredGeminiApiKey());
  const [showApiKey, setShowApiKey] = useState(false);
  const [apiKeyNotice, setApiKeyNotice] = useState('');
  const hasEnvApiKey = Boolean(getEnvGeminiApiKey());
  const hasStoredApiKey = Boolean(getStoredGeminiApiKey());

  const handleSaveApiKey = (event: React.FormEvent) => {
    event.preventDefault();
    setStoredGeminiApiKey(apiKeyInput);
    setApiKeyNotice(
      apiKeyInput.trim()
        ? 'Custom Gemini API key saved in browser storage.'
        : hasEnvApiKey
          ? 'Custom key cleared. Using built-in environment key.'
          : 'Custom key cleared.'
    );
    setTimeout(() => setApiKeyNotice(''), 3000);
  };

  const handleClearApiKey = () => {
    setApiKeyInput('');
    setStoredGeminiApiKey('');
    setApiKeyNotice(
      hasEnvApiKey
        ? 'Custom key cleared. Using built-in environment key.'
        : 'Custom key cleared.'
    );
    setTimeout(() => setApiKeyNotice(''), 3000);
  };

  useEffect(() => {
    setCalories(String(targets.calories));
    setProtein(String(targets.protein));
    setCarbs(String(targets.carbs));
    setFat(String(targets.fat));
  }, [targets]);

  const handleSaveSettings = (event: React.FormEvent) => {
    event.preventDefault();
    if (!displayName.trim()) {
      setFormError('Display name cannot be empty.');
      setSavedBanner(false);
      return;
    }

    const cal = Number(calories);
    const pro = Number(protein);
    const carb = Number(carbs);
    const f = Number(fat);

    if (
      Number.isNaN(cal) ||
      cal < 1000 ||
      cal > 5000 ||
      Number.isNaN(pro) ||
      pro < 20 ||
      Number.isNaN(carb) ||
      carb < 20 ||
      Number.isNaN(f) ||
      f < 15
    ) {
      setFormError(
        'Please enter realistic targets (Calories 1,000–5,000 kcal; Protein & Carbs >= 20 g; Fat >= 15 g).'
      );
      setSavedBanner(false);
      return;
    }

    setTargets({
      calories: Math.round(cal),
      protein: Math.round(pro),
      carbs: Math.round(carb),
      fat: Math.round(f),
    });
    setFormError('');
    setSavedBanner(true);
    setTimeout(() => setSavedBanner(false), 3000);
  };

  const handleConfirmReset = () => {
    setTargets(INITIAL_MACRO_TARGETS);
    setCalories(String(INITIAL_MACRO_TARGETS.calories));
    setProtein(String(INITIAL_MACRO_TARGETS.protein));
    setCarbs(String(INITIAL_MACRO_TARGETS.carbs));
    setFat(String(INITIAL_MACRO_TARGETS.fat));
    setUnitSystem('metric');
    setDisplayName('Elena Rostova');
    setFormError('');
    setIsResetDialogOpen(false);
    setSavedBanner(true);
    setTimeout(() => setSavedBanner(false), 2500);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-slate-200/80 dark:border-slate-800">
        <div>
          <p className="text-xs font-medium text-[#059669] dark:text-emerald-400">
            Workspace Configuration · Local Preferences
          </p>
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white mt-1">
            Settings
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Customize appearance themes, nutrition targets, units, and reminder preferences.
          </p>
        </div>

        {savedBanner && (
          <Badge variant="emerald" icon={<Check className="w-3.5 h-3.5" />}>
            Preferences Saved
          </Badge>
        )}
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Theme & Units + Notifications */}
        <div className="lg:col-span-5 space-y-6">
          <Card>
            <CardHeader>
              <div>
                <CardTitle>Appearance Theme</CardTitle>
                <CardDescription>
                  Switch between NutriWise Light and Dark healthcare interfaces.
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <button
                type="button"
                onClick={() => setTheme('light')}
                className={`w-full p-3.5 rounded-xl border text-left flex items-center justify-between transition-colors cursor-pointer ${
                  theme === 'light'
                    ? 'border-[#059669] bg-emerald-50/70 dark:bg-emerald-950/40'
                    : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Sun className="w-4 h-4 text-[#059669]" />
                  <div>
                    <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                      Light Healthcare Theme
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Crisp #F8FAFC canvas &amp; white cards
                    </p>
                  </div>
                </div>
                {theme === 'light' && (
                  <Check className="w-4 h-4 text-[#059669] shrink-0" />
                )}
              </button>

              <button
                type="button"
                onClick={() => setTheme('dark')}
                className={`w-full p-3.5 rounded-xl border text-left flex items-center justify-between transition-colors cursor-pointer ${
                  theme === 'dark'
                    ? 'border-emerald-500 bg-emerald-950/40'
                    : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Moon className="w-4 h-4 text-amber-400" />
                  <div>
                    <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                      Dark Clinical Theme
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Deep slate contrast with emerald accents
                    </p>
                  </div>
                </div>
                {theme === 'dark' && (
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                )}
              </button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div>
                <CardTitle>Reminder Preferences</CardTitle>
                <CardDescription>
                  Control local demo notification prompts.
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                {
                  label: 'Hydration interval prompts',
                  detail: 'Gentle afternoon water intake reminders',
                  checked: hydrationAlerts,
                  toggle: () => setHydrationAlerts((v) => !v),
                },
                {
                  label: 'Balanced meal schedule alerts',
                  detail: 'Reminders aligned with your Diet Planner cadence',
                  checked: mealAlerts,
                  toggle: () => setMealAlerts((v) => !v),
                },
                {
                  label: 'Weekly nutrition summary',
                  detail: 'Highlight 7-day calorie & macro adherence',
                  checked: weeklyDigest,
                  toggle: () => setWeeklyDigest((v) => !v),
                },
              ].map((pref) => (
                <label
                  key={pref.label}
                  className="flex items-center justify-between gap-4 py-2 cursor-pointer"
                >
                  <div>
                    <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                      {pref.label}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {pref.detail}
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={pref.checked}
                    onChange={pref.toggle}
                    className="w-4 h-4 accent-[#059669] rounded cursor-pointer shrink-0"
                  />
                </label>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Right: Profile & Daily Nutrition Goals + AI Configuration */}
        <div className="lg:col-span-7 space-y-6">
          <Card>
            <CardHeader>
              <div>
                <CardTitle>Profile &amp; Daily Nutrition Goals</CardTitle>
                <CardDescription>
                  Changes update Nutrition Overview and Insights totals immediately.
                </CardDescription>
              </div>
            </CardHeader>

            <form onSubmit={handleSaveSettings}>
              <CardContent className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    label="Display Name"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                  />

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="settings-unit-system"
                      className="text-xs font-medium text-slate-700 dark:text-slate-300"
                    >
                      Preferred Units
                    </label>
                    <select
                      id="settings-unit-system"
                      value={unitSystem}
                      onChange={(e) =>
                        setUnitSystem(e.target.value as 'metric' | 'imperial')
                      }
                      className="h-10 px-3 rounded-xl bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-[#059669]"
                    >
                      <option value="metric">Metric (kg, cm, ml)</option>
                      <option value="imperial">Imperial (lbs, ft/in, fl oz)</option>
                    </select>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80">
                  <p className="text-xs font-semibold tracking-wider text-slate-400 dark:text-slate-500 mb-3">
                    Daily Macronutrient Targets
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <Input
                      label="Calories (kcal)"
                      type="number"
                      min={1000}
                      max={5000}
                      className="tabular-nums font-mono"
                      value={calories}
                      onChange={(e) => setCalories(e.target.value)}
                    />
                    <Input
                      label="Protein (g)"
                      type="number"
                      min={20}
                      className="tabular-nums font-mono"
                      value={protein}
                      onChange={(e) => setProtein(e.target.value)}
                    />
                    <Input
                      label="Carbs (g)"
                      type="number"
                      min={20}
                      className="tabular-nums font-mono"
                      value={carbs}
                      onChange={(e) => setCarbs(e.target.value)}
                    />
                    <Input
                      label="Fat (g)"
                      type="number"
                      min={15}
                      className="tabular-nums font-mono"
                      value={fat}
                      onChange={(e) => setFat(e.target.value)}
                    />
                  </div>
                </div>

                {formError && (
                  <p className="text-xs text-rose-600 dark:text-rose-400">{formError}</p>
                )}
              </CardContent>

              <CardFooter>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setIsResetDialogOpen(true)}
                  leftIcon={<RotateCcw className="w-3.5 h-3.5" />}
                >
                  Reset Defaults
                </Button>
                <Button type="submit" variant="primary" size="sm">
                  Save Preferences
                </Button>
              </CardFooter>
            </form>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <KeyRound className="w-4 h-4 text-[#059669]" />
                    AI Configuration (Gemini API Key)
                  </CardTitle>
                  <CardDescription>
                    Powers AI Health Chat and AI Symptom Checker directly from your browser.
                  </CardDescription>
                </div>
                <Badge variant={hasStoredApiKey || hasEnvApiKey ? 'emerald' : 'amber'}>
                  {hasStoredApiKey
                    ? 'Custom Key Active'
                    : hasEnvApiKey
                      ? 'Built-in Key Active'
                      : 'Key Required'}
                </Badge>
              </div>
            </CardHeader>

            <form onSubmit={handleSaveApiKey}>
              <CardContent className="space-y-3">
                <Input
                  label="Custom Gemini API Key (Optional Override)"
                  type={showApiKey ? 'text' : 'password'}
                  value={apiKeyInput}
                  onChange={(e) => setApiKeyInput(e.target.value)}
                  placeholder="Paste your Gemini API key..."
                  helperText="Stored only in this browser's localStorage. Leave blank to use the deployed VITE_GEMINI_API_KEY."
                  rightSlot={
                    <button
                      type="button"
                      onClick={() => setShowApiKey((v) => !v)}
                      aria-label={showApiKey ? 'Hide API key' : 'Show API key'}
                      className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 cursor-pointer"
                    >
                      {showApiKey ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  }
                />

                {apiKeyNotice && (
                  <p className="text-xs text-[#059669] dark:text-emerald-400">
                    {apiKeyNotice}
                  </p>
                )}
              </CardContent>

              <CardFooter>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={handleClearApiKey}
                  disabled={!apiKeyInput && !hasStoredApiKey}
                >
                  Clear Custom Key
                </Button>
                <Button type="submit" variant="primary" size="sm">
                  Save API Key
                </Button>
              </CardFooter>
            </form>
          </Card>
        </div>
      </div>

      <ConfirmDialog
        open={isResetDialogOpen}
        title="Reset nutrition targets to defaults?"
        description="This restores daily targets to 2,100 kcal (130 g protein, 220 g carbs, 70 g fat) and metric display defaults."
        confirmLabel="Reset Defaults"
        destructive={false}
        onConfirm={handleConfirmReset}
        onCancel={() => setIsResetDialogOpen(false)}
      />
    </div>
  );
}
