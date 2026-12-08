import { useMemo, useState } from 'react';
import { Calculator, Info, RotateCcw } from 'lucide-react';
import { BmiCategoryId, UnitSystem } from '../../types/healthTools';
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Input,
} from '../ui';

interface BmiClassification {
  id: BmiCategoryId;
  label: string;
  rangeText: string;
  badgeVariant: 'amber' | 'emerald' | 'rose' | 'neutral';
  summary: string;
}

interface ParsedFeetHeight {
  isValid: boolean;
  feet: number;
  inches: number;
  totalInches: number;
  cm: number;
  error: string;
}

/**
 * Parses height entered in feet-and-inches shorthand such as:
 * "6.1", "6,5", "5.10", "5'7", "5' 11\"", "6 2", or "6".
 */
function parseFeetHeight(raw: string): ParsedFeetHeight {
  const trimmed = raw.trim();
  if (!trimmed) {
    return {
      isValid: false,
      feet: 0,
      inches: 0,
      totalInches: 0,
      cm: 0,
      error: 'Enter height in feet (e.g., 6.1, 6,5, or 5.10).',
    };
  }

  // Handle incomplete trailing separator like "6." or "6,"
  if (/[.,']\s*$/.test(trimmed)) {
    return {
      isValid: false,
      feet: 0,
      inches: 0,
      totalInches: 0,
      cm: 0,
      error: 'Add inches after "." or "," (e.g., 6.1 or 6,5).',
    };
  }

  const match = trimmed.match(
    /^(\d+)(?:\s*(?:ft|'|feet)\s*|\s*[.,\s]\s*)?(\d+)?(?:\s*(?:in|inch|inches|")?)?$/i
  );

  if (!match) {
    return {
      isValid: false,
      feet: 0,
      inches: 0,
      totalInches: 0,
      cm: 0,
      error: 'Use format like 6.1, 6,5, 5.10, or 6.',
    };
  }

  const feet = Number(match[1]);
  const inches = match[2] !== undefined ? Number(match[2]) : 0;

  if (Number.isNaN(feet) || Number.isNaN(inches) || inches < 0 || inches > 11) {
    return {
      isValid: false,
      feet,
      inches,
      totalInches: 0,
      cm: 0,
      error: 'Inches must be between 0 and 11 (e.g., 6.1, 6,5, or 5.11).',
    };
  }

  const totalInches = feet * 12 + inches;
  if (totalInches < 36 || totalInches > 96) {
    return {
      isValid: false,
      feet,
      inches,
      totalInches,
      cm: totalInches * 2.54,
      error: 'Height must be between 3.0 and 8.0 ft.',
    };
  }

  return {
    isValid: true,
    feet,
    inches,
    totalInches,
    cm: totalInches * 2.54,
    error: '',
  };
}

function classifyBmi(bmi: number): BmiClassification {
  if (bmi < 18.5) {
    return {
      id: 'underweight',
      label: 'Underweight',
      rangeText: 'Below 18.5',
      badgeVariant: 'amber',
      summary:
        'A BMI below 18.5 falls in the underweight range. Consider discussing balanced nutrient intake and body composition with a clinician or registered dietitian.',
    };
  }
  if (bmi < 25) {
    return {
      id: 'healthy',
      label: 'Healthy Weight',
      rangeText: '18.5 – 24.9',
      badgeVariant: 'emerald',
      summary:
        'A BMI between 18.5 and 24.9 falls within the standard healthy weight reference band for most adults. Maintaining regular activity and whole-food nutrition supports long-term metabolic health.',
    };
  }
  if (bmi < 30) {
    return {
      id: 'overweight',
      label: 'Overweight',
      rangeText: '25.0 – 29.9',
      badgeVariant: 'amber',
      summary:
        'A BMI between 25.0 and 29.9 falls in the overweight category. Because BMI does not distinguish lean muscle from fat mass, pairing it with waist circumference and fitness markers gives fuller context.',
    };
  }
  return {
    id: 'obesity',
    label: 'Obesity',
    rangeText: '30.0 and above',
    badgeVariant: 'rose',
    summary:
      'A BMI of 30.0 or higher falls in the obesity reference range. A healthcare provider can help interpret this alongside blood pressure, metabolic labs, and individualized nutrition goals.',
  };
}

export function BmiCalculatorPage() {
  const [unitSystem, setUnitSystem] = useState<UnitSystem>('feet');

  // Feet & inches single-field input (e.g. "6.1", "6,5", "5.10")
  const [heightFeetInput, setHeightFeetInput] = useState<string>('5.7');

  // Metric inputs
  const [heightCm, setHeightCm] = useState<string>('170');
  const [weightKg, setWeightKg] = useState<string>('64');

  // Imperial weight input
  const [weightLbs, setWeightLbs] = useState<string>('141');

  const calculation = useMemo(() => {
    let bmi = 0;
    let healthyMinWeight = '';
    let healthyMaxWeight = '';
    let isValid = false;

    const parsedFeet = parseFeetHeight(heightFeetInput);

    const metricWeightNum = Number(weightKg);
    const kgWeightError =
      (unitSystem === 'feet' || unitSystem === 'metric') &&
      (weightKg.trim() === '' ||
        Number.isNaN(metricWeightNum) ||
        metricWeightNum < 20 ||
        metricWeightNum > 300)
        ? 'Enter weight between 20 and 300 kg.'
        : '';

    const metricHeightNum = Number(heightCm);
    const metricHeightError =
      unitSystem === 'metric' &&
      (heightCm.trim() === '' ||
        Number.isNaN(metricHeightNum) ||
        metricHeightNum < 80 ||
        metricHeightNum > 250)
        ? 'Enter height between 80 and 250 cm.'
        : '';

    const impWeightNum = Number(weightLbs);
    const impWeightError =
      unitSystem === 'imperial' &&
      (weightLbs.trim() === '' ||
        Number.isNaN(impWeightNum) ||
        impWeightNum < 45 ||
        impWeightNum > 660)
        ? 'Enter weight between 45 and 660 lbs.'
        : '';

    const feetHeightError =
      unitSystem === 'feet' || unitSystem === 'imperial' ? parsedFeet.error : '';

    if (unitSystem === 'feet') {
      if (parsedFeet.isValid && !kgWeightError) {
        const hMeters = parsedFeet.totalInches * 0.0254;
        bmi = metricWeightNum / (hMeters * hMeters);
        healthyMinWeight = `${(18.5 * hMeters * hMeters).toFixed(1)} kg`;
        healthyMaxWeight = `${(24.9 * hMeters * hMeters).toFixed(1)} kg`;
        isValid = true;
      }
    } else if (unitSystem === 'metric') {
      if (!metricHeightError && !kgWeightError) {
        const hMeters = metricHeightNum / 100;
        bmi = metricWeightNum / (hMeters * hMeters);
        healthyMinWeight = `${(18.5 * hMeters * hMeters).toFixed(1)} kg`;
        healthyMaxWeight = `${(24.9 * hMeters * hMeters).toFixed(1)} kg`;
        isValid = true;
      }
    } else {
      if (parsedFeet.isValid && !impWeightError) {
        bmi =
          (703 * impWeightNum) /
          (parsedFeet.totalInches * parsedFeet.totalInches);
        const minLbs =
          (18.5 * parsedFeet.totalInches * parsedFeet.totalInches) / 703;
        const maxLbs =
          (24.9 * parsedFeet.totalInches * parsedFeet.totalInches) / 703;
        healthyMinWeight = `${Math.round(minLbs)} lbs`;
        healthyMaxWeight = `${Math.round(maxLbs)} lbs`;
        isValid = true;
      }
    }

    const roundedBmi = isValid ? Number(bmi.toFixed(1)) : 0;
    const category = isValid ? classifyBmi(roundedBmi) : null;
    // Scale indicator between BMI 14 and 40
    const indicatorPct = isValid
      ? Math.min(100, Math.max(0, ((roundedBmi - 14) / (40 - 14)) * 100))
      : 0;

    return {
      isValid,
      bmi: roundedBmi,
      category,
      healthyRange: isValid ? `${healthyMinWeight} – ${healthyMaxWeight}` : '—',
      indicatorPct,
      parsedFeet,
      feetHeightError,
      metricHeightError,
      kgWeightError,
      impWeightError,
    };
  }, [unitSystem, heightFeetInput, heightCm, weightKg, weightLbs]);

  const handleReset = () => {
    setHeightFeetInput('5.7');
    setHeightCm('170');
    setWeightKg('64');
    setWeightLbs('141');
  };

  const handleFeetSliderChange = (totalInchesValue: number) => {
    const ft = Math.floor(totalInchesValue / 12);
    const inches = totalInchesValue % 12;
    setHeightFeetInput(`${ft}.${inches}`);
  };

  const feetHelperText = calculation.parsedFeet.isValid
    ? `Parsed as ${calculation.parsedFeet.feet} ft ${calculation.parsedFeet.inches} in (${calculation.parsedFeet.cm.toFixed(1)} cm) · Format: 6.1, 6,5, 5.10`
    : 'Enter feet & inches like 6.1, 6,5, or 5.10';

  return (
    <div className="space-y-6">
      {/* Header */}
      <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-slate-200/80 dark:border-slate-800">
        <div>
          <p className="text-xs font-medium text-[#059669] dark:text-emerald-400">
            Health Screening Tool · General Education
          </p>
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white mt-1">
            BMI Calculator
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Compute your Body Mass Index using feet (e.g. 6.1 or 6,5), centimeters, or pounds.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Measurement unit system"
          className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200/70 dark:border-slate-700/70 self-start sm:self-auto"
        >
          <button
            type="button"
            role="tab"
            aria-selected={unitSystem === 'feet'}
            onClick={() => setUnitSystem('feet')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
              unitSystem === 'feet'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            Feet / kg
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={unitSystem === 'metric'}
            onClick={() => setUnitSystem('metric')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
              unitSystem === 'metric'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            Metric (cm / kg)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={unitSystem === 'imperial'}
            onClick={() => setUnitSystem('imperial')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
              unitSystem === 'imperial'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            Imperial (ft / lbs)
          </button>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Measurements Form */}
        <Card className="lg:col-span-5">
          <CardHeader>
            <div>
              <CardTitle>Body Measurements</CardTitle>
              <CardDescription>
                Enter your height and weight to calculate BMI instantly.
              </CardDescription>
            </div>
            <div className="w-9 h-9 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-[#059669] dark:text-emerald-400 flex items-center justify-center shrink-0">
              <Calculator className="w-4 h-4" />
            </div>
          </CardHeader>

          <CardContent className="space-y-5">
            {(unitSystem === 'feet' || unitSystem === 'imperial') && (
              <div className="space-y-2">
                <Input
                  label="Height (ft)"
                  type="text"
                  inputMode="decimal"
                  placeholder="e.g. 6.1 or 6,5"
                  className="tabular-nums font-mono"
                  value={heightFeetInput}
                  onChange={(e) => setHeightFeetInput(e.target.value)}
                  error={calculation.feetHeightError}
                  helperText={feetHelperText}
                />
                <input
                  type="range"
                  min={48}
                  max={84}
                  value={
                    calculation.parsedFeet.isValid
                      ? Math.min(84, Math.max(48, calculation.parsedFeet.totalInches))
                      : 67
                  }
                  onChange={(e) => handleFeetSliderChange(Number(e.target.value))}
                  aria-label="Height slider in feet and inches"
                  className="w-full accent-[#059669] cursor-pointer"
                />
              </div>
            )}

            {unitSystem === 'metric' && (
              <div className="space-y-2">
                <Input
                  label="Height (cm)"
                  type="number"
                  min={80}
                  max={250}
                  className="tabular-nums font-mono"
                  value={heightCm}
                  onChange={(e) => setHeightCm(e.target.value)}
                  error={calculation.metricHeightError}
                  helperText="Valid range: 80–250 cm"
                />
                <input
                  type="range"
                  min={120}
                  max={220}
                  value={Math.min(220, Math.max(120, Number(heightCm) || 170))}
                  onChange={(e) => setHeightCm(e.target.value)}
                  aria-label="Height slider in centimeters"
                  className="w-full accent-[#059669] cursor-pointer"
                />
              </div>
            )}

            {unitSystem === 'feet' || unitSystem === 'metric' ? (
              <div className="space-y-2">
                <Input
                  label="Weight (kg)"
                  type="number"
                  min={20}
                  max={300}
                  step="0.5"
                  className="tabular-nums font-mono"
                  value={weightKg}
                  onChange={(e) => setWeightKg(e.target.value)}
                  error={calculation.kgWeightError}
                  helperText="Valid range: 20–300 kg"
                />
                <input
                  type="range"
                  min={35}
                  max={160}
                  step="0.5"
                  value={Math.min(160, Math.max(35, Number(weightKg) || 64))}
                  onChange={(e) => setWeightKg(e.target.value)}
                  aria-label="Weight slider in kilograms"
                  className="w-full accent-[#059669] cursor-pointer"
                />
              </div>
            ) : (
              <div className="space-y-2">
                <Input
                  label="Weight (lbs)"
                  type="number"
                  min={45}
                  max={660}
                  className="tabular-nums font-mono"
                  value={weightLbs}
                  onChange={(e) => setWeightLbs(e.target.value)}
                  error={calculation.impWeightError}
                  helperText="Valid range: 45–660 lbs"
                />
                <input
                  type="range"
                  min={80}
                  max={350}
                  value={Math.min(350, Math.max(80, Number(weightLbs) || 141))}
                  onChange={(e) => setWeightLbs(e.target.value)}
                  aria-label="Weight slider in pounds"
                  className="w-full accent-[#059669] cursor-pointer"
                />
              </div>
            )}
          </CardContent>

          <CardFooter>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Formula:{' '}
              {unitSystem === 'imperial' ? '703 × lbs / in²' : 'kg / m²'}
            </span>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleReset}
              leftIcon={<RotateCcw className="w-3.5 h-3.5" />}
            >
              Reset
            </Button>
          </CardFooter>
        </Card>

        {/* Right: Result + Visual Indicator + Educational Explanation */}
        <Card className="lg:col-span-7">
          <CardHeader>
            <div>
              <CardTitle>BMI Result &amp; Indicator</CardTitle>
              <CardDescription>
                Calculated directly from your entered height and weight.
              </CardDescription>
            </div>
            {calculation.category && (
              <Badge variant={calculation.category.badgeVariant}>
                {calculation.category.label}
              </Badge>
            )}
          </CardHeader>

          <CardContent className="space-y-6">
            {calculation.isValid && calculation.category ? (
              <>
                {/* Main Readout */}
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-slate-100 dark:border-slate-800/80">
                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Calculated BMI Value
                    </p>
                    <div className="flex items-baseline gap-2.5 mt-1">
                      <span className="font-display text-4xl font-bold tracking-tight text-slate-900 dark:text-white tabular-nums">
                        {calculation.bmi.toFixed(1)}
                      </span>
                      <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
                        kg/m² ({calculation.category.rangeText})
                      </span>
                    </div>
                  </div>

                  <div className="sm:text-right">
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Reference Healthy Weight Range
                    </p>
                    <p className="font-display text-base font-semibold text-[#059669] dark:text-emerald-400 mt-0.5 tabular-nums">
                      {calculation.healthyRange}
                    </p>
                  </div>
                </div>

                {/* Visual BMI Spectrum Bar */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                    <span>BMI Scale Indicator</span>
                    <span className="font-mono tabular-nums">
                      Your score: {calculation.bmi.toFixed(1)}
                    </span>
                  </div>

                  <div className="relative pt-4 pb-2">
                    {/* Marker Pin */}
                    <div
                      className="absolute top-0 -translate-x-1/2 flex flex-col items-center transition-all duration-300"
                      style={{ left: `${calculation.indicatorPct}%` }}
                    >
                      <span className="w-3 h-3 rounded-full bg-slate-900 dark:bg-white border-2 border-white dark:border-slate-900 shadow-sm" />
                    </div>

                    {/* Calibrated Segments (14 to 40 = 26 span) */}
                    <div className="h-3.5 w-full rounded-full overflow-hidden flex">
                      <div
                        style={{ width: '17.3%' }}
                        className="bg-sky-400 dark:bg-sky-500"
                        title="Underweight (< 18.5)"
                      />
                      <div
                        style={{ width: '25%' }}
                        className="bg-[#059669]"
                        title="Healthy Weight (18.5 – 24.9)"
                      />
                      <div
                        style={{ width: '19.2%' }}
                        className="bg-amber-400 dark:bg-amber-500"
                        title="Overweight (25.0 – 29.9)"
                      />
                      <div
                        style={{ width: '38.5%' }}
                        className="bg-rose-500"
                        title="Obesity (30.0+)"
                      />
                    </div>

                    <div className="grid grid-cols-4 text-[11px] text-slate-500 dark:text-slate-400 mt-2">
                      <span>Underweight &lt;18.5</span>
                      <span>Healthy 18.5–24.9</span>
                      <span>Overweight 25–29.9</span>
                      <span className="text-right">Obesity 30+</span>
                    </div>
                  </div>
                </div>

                {/* General Educational Explanation */}
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/75 dark:border-slate-800 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-800 dark:text-slate-100">
                    <Info className="w-4 h-4 text-[#059669] dark:text-emerald-400 shrink-0" />
                    <span>General Educational Context</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {calculation.category.summary}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    BMI is a population-level screening estimate based strictly on height and
                    weight. It does not directly measure body fat percentage, muscle mass, or
                    metabolic health, and should not substitute for personalized clinical assessment.
                  </p>
                </div>
              </>
            ) : (
              <div className="py-10 text-center">
                <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
                  Enter valid height and weight measurements
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Please check the valid measurement range to display your BMI calculation.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
