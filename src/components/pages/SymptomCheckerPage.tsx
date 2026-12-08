import { KeyboardEvent, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  MessageSquareText,
  Plus,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  Stethoscope,
  X,
} from 'lucide-react';
import { useNavigation } from '../../context/NavigationContext';
import { useNutrition } from '../../context/NutritionContext';
import {
  ADDITIONAL_SYMPTOM_OPTIONS,
  ONSET_OPTIONS,
  PRIMARY_SYMPTOM_OPTIONS,
} from '../../data/healthToolsMock';
import { analyzeSymptomsWithAi } from '../../services/symptomCheckerService';
import {
  SymptomAnalysisResult,
  SymptomOnset,
  SymptomSeverity,
} from '../../types/healthTools';
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '../ui';

const SEVERITY_OPTIONS: Array<{
  id: SymptomSeverity;
  label: string;
  description: string;
}> = [
  {
    id: 'mild',
    label: 'Mild',
    description: 'Noticeable discomfort that does not interrupt normal daily activities.',
  },
  {
    id: 'moderate',
    label: 'Moderate',
    description: 'Interferes with work, appetite, exercise, or restful sleep.',
  },
  {
    id: 'severe',
    label: 'Severe',
    description: 'Significantly limits daily functioning or feels intense or worsening.',
  },
];

interface CustomChipInputProps {
  id: string;
  label: string;
  placeholder: string;
  items: string[];
  onAdd: (value: string) => void;
  onRemove: (value: string) => void;
}

function CustomChipInput({
  id,
  label,
  placeholder,
  items,
  onAdd,
  onRemove,
}: CustomChipInputProps) {
  const [draft, setDraft] = useState('');

  const submitDraft = () => {
    const trimmed = draft.trim();
    if (!trimmed) return;
    onAdd(trimmed);
    setDraft('');
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      submitDraft();
    }
  };

  return (
    <div className="space-y-2.5 pt-1">
      <label
        htmlFor={id}
        className="block text-xs font-medium text-slate-700 dark:text-slate-300"
      >
        {label}
      </label>
      <div className="flex flex-col sm:flex-row gap-2">
        <input
          id={id}
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className="flex-1 h-10 px-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 border border-slate-200 dark:border-slate-700 focus:outline-none focus:border-[#059669]"
        />
        <Button
          variant="secondary"
          size="md"
          onClick={submitDraft}
          disabled={!draft.trim()}
          leftIcon={<Plus className="w-4 h-4" />}
        >
          Add Custom
        </Button>
      </div>

      {items.length > 0 && (
        <div className="flex flex-wrap gap-2 pt-1">
          {items.map((item) => (
            <span
              key={item}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-emerald-50 dark:bg-emerald-950/50 text-[#065F46] dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800"
            >
              <span>{item}</span>
              <button
                type="button"
                onClick={() => onRemove(item)}
                aria-label={`Remove ${item}`}
                className="rounded-full p-0.5 hover:bg-emerald-200/70 dark:hover:bg-emerald-900/80 transition-colors cursor-pointer"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

function GuidanceSection({
  title,
  items,
}: {
  title: string;
  items: string[];
}) {
  if (items.length === 0) return null;
  return (
    <div className="space-y-2.5">
      <p className="text-xs font-semibold tracking-wider uppercase text-slate-400 dark:text-slate-500">
        {title}
      </p>
      <ul className="space-y-2">
        {items.map((item) => (
          <li
            key={item}
            className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed flex items-start gap-2.5"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#059669] mt-2 shrink-0" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SymptomCheckerPage() {
  const { navigate } = useNavigation();
  const { totals, targets } = useNutrition();

  const [step, setStep] = useState<number>(1);
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [customSymptoms, setCustomSymptoms] = useState<string[]>([]);
  const [customNote, setCustomNote] = useState('');
  const [onset, setOnset] = useState<SymptomOnset>('2-3-days');
  const [customOnset, setCustomOnset] = useState('');
  const [severity, setSeverity] = useState<SymptomSeverity>('mild');
  const [additionalSymptoms, setAdditionalSymptoms] = useState<string[]>([]);
  const [customAdditionalSymptoms, setCustomAdditionalSymptoms] = useState<string[]>([]);

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisError, setAnalysisError] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<SymptomAnalysisResult | null>(null);

  const hasRedFlag = useMemo(() => {
    const primaryFlag = selectedSymptoms.some(
      (id) => PRIMARY_SYMPTOM_OPTIONS.find((s) => s.id === id)?.urgent
    );
    const additionalFlag = additionalSymptoms.some(
      (id) => ADDITIONAL_SYMPTOM_OPTIONS.find((s) => s.id === id)?.urgent
    );
    return primaryFlag || additionalFlag || severity === 'severe';
  }, [selectedSymptoms, additionalSymptoms, severity]);

  const isUrgentResult = hasRedFlag || analysisResult?.urgencyLevel === 'urgent';

  const togglePrimarySymptom = (id: string) => {
    setSelectedSymptoms((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const addUniqueItem = (
    setter: React.Dispatch<React.SetStateAction<string[]>>,
    value: string
  ) => {
    setter((prev) => {
      const exists = prev.some((item) => item.toLowerCase() === value.toLowerCase());
      return exists ? prev : [...prev, value];
    });
  };

  const toggleAdditionalSymptom = (id: string) => {
    if (id === 'none') {
      setAdditionalSymptoms((prev) => (prev.includes('none') ? [] : ['none']));
      return;
    }
    setAdditionalSymptoms((prev) => {
      const withoutNone = prev.filter((item) => item !== 'none');
      return withoutNone.includes(id)
        ? withoutNone.filter((item) => item !== id)
        : [...withoutNone, id];
    });
  };

  const handleReset = () => {
    setStep(1);
    setSelectedSymptoms([]);
    setCustomSymptoms([]);
    setCustomNote('');
    setOnset('2-3-days');
    setCustomOnset('');
    setSeverity('mild');
    setAdditionalSymptoms([]);
    setCustomAdditionalSymptoms([]);
    setIsAnalyzing(false);
    setAnalysisError(null);
    setAnalysisResult(null);
  };

  const selectedLabels = PRIMARY_SYMPTOM_OPTIONS.filter((s) =>
    selectedSymptoms.includes(s.id)
  ).map((s) => s.label);

  const allReportedSymptoms = [...selectedLabels, ...customSymptoms];

  const resolvedOnsetLabel =
    onset === 'custom'
      ? customOnset.trim() || 'Custom timing'
      : ONSET_OPTIONS.find((o) => o.id === onset)?.label || onset;

  const selectedAdditionalLabels = ADDITIONAL_SYMPTOM_OPTIONS.filter(
    (s) => additionalSymptoms.includes(s.id) && s.id !== 'none'
  ).map((s) => s.label);

  const allAdditionalFactors = [
    ...selectedAdditionalLabels,
    ...customAdditionalSymptoms,
  ];

  const handleAnalyzeWithAi = async () => {
    setIsAnalyzing(true);
    setAnalysisError(null);

    try {
      const result = await analyzeSymptomsWithAi({
        symptoms: allReportedSymptoms,
        onset: resolvedOnsetLabel,
        severity,
        additionalSymptoms: allAdditionalFactors,
        notes: customNote.trim(),
        hasClientRedFlag: hasRedFlag,
        nutritionContext: {
          calories: totals.calories,
          calorieTarget: targets.calories,
          protein: totals.protein,
          proteinTarget: targets.protein,
          carbs: totals.carbs,
          carbsTarget: targets.carbs,
          fat: totals.fat,
          fatTarget: targets.fat,
        },
      });
      setAnalysisResult(result);
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'Unable to complete AI symptom analysis right now.';
      setAnalysisError(message);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const canProceedStep1 =
    selectedSymptoms.length > 0 || customSymptoms.length > 0 || customNote.trim().length > 0;
  const canProceedStep2 = onset !== 'custom' || customOnset.trim().length > 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-slate-200/80 dark:border-slate-800">
        <div>
          <p className="text-xs font-medium text-[#059669] dark:text-emerald-400">
            AI-Assisted Wellness Triage · Non-Diagnostic
          </p>
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white mt-1">
            AI Symptom Checker
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Select symptoms or add your own custom symptoms and notes for personalized AI wellness guidance.
          </p>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={handleReset}
          disabled={isAnalyzing}
          leftIcon={<RotateCcw className="w-3.5 h-3.5" />}
        >
          Start Over
        </Button>
      </section>

      {/* Emergency Warning Box */}
      <div
        role="alert"
        className={`p-4 rounded-2xl border flex items-start gap-3 ${
          isUrgentResult
            ? 'bg-rose-50 dark:bg-rose-950/35 border-rose-300 dark:border-rose-800'
            : 'bg-amber-50/75 dark:bg-amber-950/25 border-amber-200/80 dark:border-amber-900/45'
        }`}
      >
        <AlertTriangle
          className={`w-5 h-5 shrink-0 mt-0.5 ${
            isUrgentResult
              ? 'text-rose-600 dark:text-rose-400'
              : 'text-amber-700 dark:text-amber-400'
          }`}
          aria-hidden="true"
        />
        <div className="space-y-1">
          <p
            className={`text-xs font-semibold ${
              isUrgentResult
                ? 'text-rose-900 dark:text-rose-200'
                : 'text-amber-900 dark:text-amber-200'
            }`}
          >
            {isUrgentResult
              ? 'Urgent Care Advisory — High-Concern Symptom Detected'
              : 'Emergency Warning & Medical Disclaimer'}
          </p>
          <p
            className={`text-xs leading-relaxed ${
              isUrgentResult
                ? 'text-rose-800 dark:text-rose-200/90'
                : 'text-amber-900/90 dark:text-amber-200/85'
            }`}
          >
            This AI assistant provides <strong>general educational wellness guidance only</strong>{' '}
            and does not diagnose diseases or prescribe medication. Seek immediate emergency care
            (call emergency services or go to the nearest ER) for chest pain, trouble breathing,
            fainting, sudden weakness, or severe/worsening symptoms.
          </p>
        </div>
      </div>

      {/* Questionnaire or AI Results */}
      {!analysisResult ? (
        <Card>
          <CardHeader className="border-b border-slate-100 dark:border-slate-800/80 pb-4">
            <div>
              <CardTitle>
                Step {step} of 4:{' '}
                {step === 1
                  ? 'What symptoms are you experiencing?'
                  : step === 2
                  ? 'When did they start?'
                  : step === 3
                  ? 'How severe are they?'
                  : 'Are there any additional symptoms or context?'}
              </CardTitle>
              <CardDescription>
                Select from the options below or type your own custom symptoms and details.
              </CardDescription>
            </div>
            <Badge variant="neutral">Question {step} / 4</Badge>
          </CardHeader>

          <CardContent className="pt-6 space-y-5">
            {/* Step Progress Bar */}
            <div className="grid grid-cols-4 gap-2">
              {[1, 2, 3, 4].map((idx) => (
                <div
                  key={idx}
                  className={`h-1.5 rounded-full transition-colors ${
                    idx <= step
                      ? 'bg-[#059669]'
                      : 'bg-slate-100 dark:bg-slate-800'
                  }`}
                />
              ))}
            </div>

            {step === 1 && (
              <div className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {PRIMARY_SYMPTOM_OPTIONS.map((item) => {
                    const isChecked = selectedSymptoms.includes(item.id);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => togglePrimarySymptom(item.id)}
                        className={`p-3.5 rounded-xl border text-left flex items-start gap-3 transition-colors cursor-pointer ${
                          isChecked
                            ? 'bg-emerald-50/75 dark:bg-emerald-950/45 border-[#059669] dark:border-emerald-500'
                            : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                        }`}
                      >
                        <span
                          className={`mt-0.5 w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                            isChecked
                              ? 'bg-[#059669] border-[#059669] text-white'
                              : 'border-slate-300 dark:border-slate-600'
                          }`}
                        >
                          {isChecked && <Check className="w-3 h-3 stroke-[2.5]" />}
                        </span>
                        <span className="text-sm text-slate-800 dark:text-slate-100 leading-snug">
                          {item.label}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <CustomChipInput
                  id="custom-primary-symptom"
                  label="Add your own symptom (if not listed above)"
                  placeholder="Type a symptom (e.g., acidity, joint pain, throat irritation, weakness) and click Add..."
                  items={customSymptoms}
                  onAdd={(val) => addUniqueItem(setCustomSymptoms, val)}
                  onRemove={(val) =>
                    setCustomSymptoms((prev) => prev.filter((item) => item !== val))
                  }
                />

                <div>
                  <label
                    htmlFor="symptom-notes"
                    className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                  >
                    Optional symptom notes or extra context for AI
                  </label>
                  <textarea
                    id="symptom-notes"
                    rows={3}
                    value={customNote}
                    onChange={(e) => setCustomNote(e.target.value)}
                    placeholder="Write any extra details in English or Roman Urdu (e.g., happens after lunch, worse at night, recently changed diet)..."
                    className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 border border-slate-200 dark:border-slate-700 focus:outline-none focus:border-[#059669]"
                  />
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {ONSET_OPTIONS.map((option) => {
                    const isSelected = onset === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => setOnset(option.id)}
                        className={`p-4 rounded-xl border text-left flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-emerald-50/75 dark:bg-emerald-950/45 border-[#059669] dark:border-emerald-500'
                            : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                        }`}
                      >
                        <span className="text-sm font-medium text-slate-900 dark:text-slate-100">
                          {option.label}
                        </span>
                        {isSelected && (
                          <Check className="w-4 h-4 text-[#059669] dark:text-emerald-400 shrink-0" />
                        )}
                      </button>
                    );
                  })}

                  <button
                    type="button"
                    onClick={() => setOnset('custom')}
                    className={`p-4 rounded-xl border text-left flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                      onset === 'custom'
                        ? 'bg-emerald-50/75 dark:bg-emerald-950/45 border-[#059669] dark:border-emerald-500'
                        : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                    }`}
                  >
                    <span className="text-sm font-medium text-slate-900 dark:text-slate-100">
                      Other / Custom timing
                    </span>
                    {onset === 'custom' && (
                      <Check className="w-4 h-4 text-[#059669] dark:text-emerald-400 shrink-0" />
                    )}
                  </button>
                </div>

                {onset === 'custom' && (
                  <div>
                    <label
                      htmlFor="custom-onset"
                      className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                    >
                      Describe when your symptoms started
                    </label>
                    <input
                      id="custom-onset"
                      type="text"
                      value={customOnset}
                      onChange={(e) => setCustomOnset(e.target.value)}
                      placeholder="e.g., Started 2 hours ago after dinner, or every morning for 3 weeks..."
                      className="w-full h-10 px-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 border border-slate-200 dark:border-slate-700 focus:outline-none focus:border-[#059669]"
                    />
                  </div>
                )}
              </div>
            )}

            {step === 3 && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {SEVERITY_OPTIONS.map((option) => {
                  const isSelected = severity === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setSeverity(option.id)}
                      className={`p-4 rounded-xl border text-left transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-emerald-50/75 dark:bg-emerald-950/45 border-[#059669] dark:border-emerald-500'
                          : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                          {option.label}
                        </span>
                        {isSelected && (
                          <Check className="w-4 h-4 text-[#059669] dark:text-emerald-400" />
                        )}
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
                        {option.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            )}

            {step === 4 && (
              <div className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {ADDITIONAL_SYMPTOM_OPTIONS.map((item) => {
                    const isChecked = additionalSymptoms.includes(item.id);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => toggleAdditionalSymptom(item.id)}
                        className={`p-3.5 rounded-xl border text-left flex items-center gap-3 transition-colors cursor-pointer ${
                          isChecked
                            ? 'bg-emerald-50/75 dark:bg-emerald-950/45 border-[#059669] dark:border-emerald-500'
                            : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                        }`}
                      >
                        <span
                          className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                            isChecked
                              ? 'bg-[#059669] border-[#059669] text-white'
                              : 'border-slate-300 dark:border-slate-600'
                          }`}
                        >
                          {isChecked && <Check className="w-3 h-3 stroke-[2.5]" />}
                        </span>
                        <span className="text-sm text-slate-800 dark:text-slate-100">
                          {item.label}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <CustomChipInput
                  id="custom-additional-symptom"
                  label="Add any other factor or additional symptom"
                  placeholder="e.g., skipped breakfast, poor sleep, mild cough, started new supplement..."
                  items={customAdditionalSymptoms}
                  onAdd={(val) => addUniqueItem(setCustomAdditionalSymptoms, val)}
                  onRemove={(val) =>
                    setCustomAdditionalSymptoms((prev) =>
                      prev.filter((item) => item !== val)
                    )
                  }
                />

                {analysisError && (
                  <div
                    role="alert"
                    className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-xs sm:text-sm text-rose-800 dark:text-rose-200"
                  >
                    {analysisError}
                  </div>
                )}
              </div>
            )}
          </CardContent>

          <CardFooter>
            <Button
              variant="outline"
              size="sm"
              disabled={step === 1 || isAnalyzing}
              onClick={() => {
                setAnalysisError(null);
                setStep((s) => Math.max(1, s - 1));
              }}
              leftIcon={<ArrowLeft className="w-3.5 h-3.5" />}
            >
              Previous
            </Button>

            {step < 4 ? (
              <Button
                variant="primary"
                size="sm"
                disabled={(step === 1 && !canProceedStep1) || (step === 2 && !canProceedStep2)}
                onClick={() => setStep((s) => Math.min(4, s + 1))}
                rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
              >
                Next Question
              </Button>
            ) : (
              <Button
                variant="primary"
                size="sm"
                isLoading={isAnalyzing}
                onClick={handleAnalyzeWithAi}
                leftIcon={<Sparkles className="w-3.5 h-3.5" />}
              >
                {isAnalyzing ? 'Analyzing with AI...' : 'Analyze Symptoms with AI'}
              </Button>
            )}
          </CardFooter>
        </Card>
      ) : (
        /* AI Guidance Summary */
        <Card>
          <CardHeader className="border-b border-slate-100 dark:border-slate-800/80 pb-4">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <CardTitle className="flex items-center gap-2">
                  <Stethoscope className="w-4 h-4 text-[#059669]" />
                  <span>{analysisResult.headline}</span>
                </CardTitle>
                <Badge
                  variant={
                    isUrgentResult
                      ? 'rose'
                      : analysisResult.urgencyLevel === 'monitor'
                      ? 'amber'
                      : 'emerald'
                  }
                >
                  {isUrgentResult
                    ? 'Urgent Review Advised'
                    : analysisResult.urgencyLevel === 'monitor'
                    ? 'Monitor Closely'
                    : 'AI Wellness Guidance'}
                </Badge>
              </div>
              <CardDescription>
                AI-generated educational guidance based on your selected and custom-entered details.
              </CardDescription>
            </div>
          </CardHeader>

          <CardContent className="pt-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pb-5 border-b border-slate-100 dark:border-slate-800/80">
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Reported Symptoms
                </p>
                <p className="text-sm font-medium text-slate-900 dark:text-white mt-1">
                  {allReportedSymptoms.length > 0
                    ? allReportedSymptoms.join(', ')
                    : customNote || 'Custom wellness note'}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Onset</p>
                <p className="text-sm font-medium text-slate-900 dark:text-white mt-1">
                  {resolvedOnsetLabel}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Reported Severity
                </p>
                <p className="text-sm font-medium text-slate-900 dark:text-white mt-1 capitalize">
                  {severity}
                </p>
              </div>
            </div>

            {(allAdditionalFactors.length > 0 || customNote.trim()) && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-5 border-b border-slate-100 dark:border-slate-800/80">
                {allAdditionalFactors.length > 0 && (
                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Additional Factors
                    </p>
                    <p className="text-sm text-slate-800 dark:text-slate-200 mt-1">
                      {allAdditionalFactors.join(', ')}
                    </p>
                  </div>
                )}
                {customNote.trim() && (
                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Your Notes
                    </p>
                    <p className="text-sm text-slate-800 dark:text-slate-200 mt-1">
                      {customNote.trim()}
                    </p>
                  </div>
                )}
              </div>
            )}

            {isUrgentResult && (
              <div className="p-4 rounded-xl bg-rose-50 dark:bg-rose-950/35 border border-rose-200 dark:border-rose-800 space-y-2">
                <div className="flex items-center gap-2 text-sm font-semibold text-rose-900 dark:text-rose-200">
                  <ShieldAlert className="w-4 h-4 shrink-0" />
                  <span>Seek Prompt Medical Evaluation</span>
                </div>
                <p className="text-xs sm:text-sm text-rose-800 dark:text-rose-200/90 leading-relaxed">
                  Based on the severity or red-flag indicators in your reported symptoms, please
                  contact a qualified medical professional promptly or seek urgent/emergency care.
                </p>
              </div>
            )}

            <div className="p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-950/30 border border-emerald-200/80 dark:border-emerald-900/60 space-y-1.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#065F46] dark:text-emerald-400">
                AI Assessment Summary (Non-Diagnostic)
              </p>
              <p className="text-sm text-slate-800 dark:text-slate-100 leading-relaxed">
                {analysisResult.summary}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <GuidanceSection
                title="Possible Contributing Factors"
                items={analysisResult.possibleFactors}
              />
              <GuidanceSection
                title="Safe Self-Care & Wellness Steps"
                items={analysisResult.selfCareTips}
              />
              <GuidanceSection
                title="When to Seek Medical Care"
                items={analysisResult.whenToSeekCare}
              />
              <GuidanceSection
                title="Helpful Questions for Your Doctor"
                items={analysisResult.questionsForDoctor}
              />
            </div>

            {analysisError && (
              <div
                role="alert"
                className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-xs sm:text-sm text-rose-800 dark:text-rose-200"
              >
                {analysisError}
              </div>
            )}
          </CardContent>

          <CardFooter className="flex-wrap gap-2">
            <div className="flex flex-wrap gap-2">
              <Button
                variant="outline"
                size="sm"
                disabled={isAnalyzing}
                onClick={() => {
                  setAnalysisResult(null);
                  setAnalysisError(null);
                }}
                leftIcon={<ArrowLeft className="w-3.5 h-3.5" />}
              >
                Edit Answers
              </Button>
              <Button
                variant="outline"
                size="sm"
                isLoading={isAnalyzing}
                onClick={handleAnalyzeWithAi}
                leftIcon={<Sparkles className="w-3.5 h-3.5" />}
              >
                Re-analyze with AI
              </Button>
            </div>

            <div className="flex flex-wrap gap-2">
              <Button
                variant="secondary"
                size="sm"
                disabled={isAnalyzing}
                onClick={() => navigate('ai-chat')}
                leftIcon={<MessageSquareText className="w-3.5 h-3.5" />}
              >
                Ask AI Health Chat
              </Button>
              <Button
                variant="primary"
                size="sm"
                disabled={isAnalyzing}
                onClick={handleReset}
              >
                New Check
              </Button>
            </div>
          </CardFooter>
        </Card>
      )}
    </div>
  );
}
