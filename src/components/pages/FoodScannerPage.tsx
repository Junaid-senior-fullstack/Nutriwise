import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  ImagePlus,
  RefreshCw,
  ScanLine,
  Trash2,
  Upload,
} from 'lucide-react';
import { useNavigation } from '../../context/NavigationContext';
import { useNutrition } from '../../context/NutritionContext';
import {
  GENERIC_UPLOAD_SAMPLE_RESULT,
  MEAL_CATEGORY_META,
  SAMPLE_SCANNER_PRESETS,
} from '../../data/nutritionMock';
import { MealCategory, SampleScanResult } from '../../types/nutrition';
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

interface SelectedImageState {
  url: string;
  name: string;
  sizeLabel: string;
  isObjectUrl: boolean;
  presetResult?: SampleScanResult;
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function FoodScannerPage() {
  const { navigate } = useNavigation();
  const { addEntry } = useNutrition();

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [selectedImage, setSelectedImage] = useState<SelectedImageState | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<SampleScanResult | null>(null);
  const [targetMeal, setTargetMeal] = useState<MealCategory>('lunch');
  const [loggedConfirmation, setLoggedConfirmation] = useState(false);
  const [uploadError, setUploadError] = useState('');

  useEffect(() => {
    return () => {
      if (selectedImage?.isObjectUrl) {
        URL.revokeObjectURL(selectedImage.url);
      }
    };
  }, [selectedImage]);

  const handleFile = (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setUploadError('Please select a valid image file (PNG, JPG, or WEBP).');
      return;
    }

    setUploadError('');
    setLoggedConfirmation(false);
    setAnalysisResult(null);

    const objectUrl = URL.createObjectURL(file);
    setSelectedImage({
      url: objectUrl,
      name: file.name,
      sizeLabel: formatFileSize(file.size),
      isObjectUrl: true,
    });
  };

  const handleFileInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    handleFile(event.target.files?.[0]);
    event.target.value = '';
  };

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
    handleFile(event.dataTransfer.files?.[0]);
  };

  const handleLoadPreset = (presetId: string) => {
    const preset = SAMPLE_SCANNER_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    setUploadError('');
    setLoggedConfirmation(false);
    setAnalysisResult(null);
    setSelectedImage({
      url: preset.imageUrl,
      name: `${preset.label}.jpg`,
      sizeLabel: 'Sample Image',
      isObjectUrl: false,
      presetResult: preset.result,
    });
    setTargetMeal(preset.result.recommendedMeal);
  };

  const handleRemoveImage = () => {
    setSelectedImage(null);
    setAnalysisResult(null);
    setLoggedConfirmation(false);
    setUploadError('');
  };

  const handleAnalyzeFood = () => {
    if (!selectedImage || isAnalyzing) return;
    setIsAnalyzing(true);
    setLoggedConfirmation(false);

    setTimeout(() => {
      const sample = selectedImage.presetResult ?? GENERIC_UPLOAD_SAMPLE_RESULT;
      setAnalysisResult(sample);
      setTargetMeal(sample.recommendedMeal);
      setIsAnalyzing(false);
    }, 750);
  };

  const handleLogToDiary = () => {
    if (!analysisResult) return;
    addEntry({
      meal: targetMeal,
      name: analysisResult.mealName,
      serving: analysisResult.servingSize,
      calories: analysisResult.calories,
      protein: analysisResult.protein,
      carbs: analysisResult.carbs,
      fat: analysisResult.fat,
      fiber: analysisResult.fiber,
    });
    setLoggedConfirmation(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-slate-200/80 dark:border-slate-800">
        <div>
          <p className="text-xs font-medium text-[#059669] dark:text-emerald-400">
            Visual Meal Preview · Demo Output Mode
          </p>
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white mt-1">
            Food Scanner
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Upload or drop a meal photo to preview sample nutrition estimation workflows.
          </p>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={() => navigate('nutrition')}
          rightIcon={<ArrowRight className="w-4 h-4" />}
        >
          Open Nutrition &amp; Diary
        </Button>
      </section>

      {/* Honest Demo Notice */}
      <div className="px-4 py-3 rounded-xl bg-amber-50/80 dark:bg-amber-950/25 border border-amber-200/80 dark:border-amber-900/45 flex items-start gap-2.5">
        <AlertCircle
          className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5"
          aria-hidden="true"
        />
        <p className="text-xs text-amber-900 dark:text-amber-200/90 leading-relaxed">
          <strong>Sample Results Notice:</strong> Uploaded images stay locally in your
          browser. Clicking <strong>Analyze Food</strong> displays representative{' '}
          <strong>sample demo results</strong> rather than live AI computer-vision recognition.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Upload & Preview */}
        <Card className="lg:col-span-6">
          <CardHeader>
            <div>
              <CardTitle>Meal Photo Upload</CardTitle>
              <CardDescription>
                Drag and drop an image or choose a sample meal photo below.
              </CardDescription>
            </div>
          </CardHeader>

          <CardContent className="space-y-4">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileInputChange}
              className="hidden"
              aria-hidden="true"
            />

            {!selectedImage ? (
              <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    fileInputRef.current?.click();
                  }
                }}
                className={`rounded-2xl border-2 border-dashed p-8 sm:p-10 text-center transition-colors cursor-pointer ${
                  isDragging
                    ? 'border-[#059669] bg-emerald-50/60 dark:bg-emerald-950/30'
                    : 'border-slate-200 dark:border-slate-700 hover:border-[#059669]/60 bg-slate-50/70 dark:bg-slate-800/40'
                }`}
              >
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950/70 text-[#059669] dark:text-emerald-400 flex items-center justify-center mx-auto">
                  <Upload className="w-6 h-6" aria-hidden="true" />
                </div>
                <p className="font-display text-sm font-semibold text-slate-900 dark:text-white mt-4">
                  Drop your meal image here, or click to browse
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Supports PNG, JPG, and WEBP image files
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="relative rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800 aspect-[4/3]">
                  <img
                    src={selectedImage.url}
                    alt={selectedImage.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-slate-900 dark:text-white truncate">
                      {selectedImage.name}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {selectedImage.sizeLabel}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => fileInputRef.current?.click()}
                      leftIcon={<RefreshCw className="w-3.5 h-3.5" />}
                    >
                      Replace
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleRemoveImage}
                      leftIcon={<Trash2 className="w-3.5 h-3.5 text-rose-500" />}
                    >
                      Remove
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {uploadError && (
              <p className="text-xs text-rose-600 dark:text-rose-400">{uploadError}</p>
            )}

            {/* Sample Quick Presets */}
            <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-2.5">
                Or test with a sample meal photo:
              </p>
              <div className="flex flex-wrap gap-2">
                {SAMPLE_SCANNER_PRESETS.map((preset) => (
                  <Button
                    key={preset.id}
                    variant="secondary"
                    size="sm"
                    onClick={() => handleLoadPreset(preset.id)}
                    leftIcon={<ImagePlus className="w-3.5 h-3.5" />}
                  >
                    {preset.label}
                  </Button>
                ))}
              </div>
            </div>
          </CardContent>

          <CardFooter>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              {selectedImage ? 'Ready for sample analysis' : 'Select an image first'}
            </span>
            <Button
              variant="primary"
              disabled={!selectedImage}
              isLoading={isAnalyzing}
              onClick={handleAnalyzeFood}
              leftIcon={<ScanLine className="w-4 h-4" />}
            >
              Analyze Food
            </Button>
          </CardFooter>
        </Card>

        {/* Right: Sample Nutrition Result Preview */}
        <Card className="lg:col-span-6">
          <CardHeader>
            <div>
              <div className="flex items-center gap-2">
                <CardTitle>Nutrition Result Preview</CardTitle>
                <Badge variant="amber">Sample Data</Badge>
              </div>
              <CardDescription>
                Estimated breakdown displayed for preview purposes only.
              </CardDescription>
            </div>
          </CardHeader>

          <CardContent>
            {analysisResult ? (
              <div className="space-y-5">
                <div className="pb-4 border-b border-slate-100 dark:border-slate-800/80">
                  <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                    {analysisResult.mealName}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    Estimated serving: {analysisResult.servingSize} · Sample Output
                  </p>
                </div>

                {/* Macro Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="p-3 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/40">
                    <p className="text-xs text-slate-600 dark:text-slate-300">Calories</p>
                    <p className="font-display text-xl font-bold text-[#065F46] dark:text-emerald-300 mt-0.5 tabular-nums">
                      {analysisResult.calories}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">kcal</p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60">
                    <p className="text-xs text-slate-500 dark:text-slate-400">Protein</p>
                    <p className="font-display text-xl font-bold text-slate-900 dark:text-white mt-0.5 tabular-nums">
                      {analysisResult.protein}g
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">sample</p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60">
                    <p className="text-xs text-slate-500 dark:text-slate-400">Carbs</p>
                    <p className="font-display text-xl font-bold text-slate-900 dark:text-white mt-0.5 tabular-nums">
                      {analysisResult.carbs}g
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">sample</p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60">
                    <p className="text-xs text-slate-500 dark:text-slate-400">Fat</p>
                    <p className="font-display text-xl font-bold text-slate-900 dark:text-white mt-0.5 tabular-nums">
                      {analysisResult.fat}g
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">sample</p>
                  </div>
                </div>

                <div className="flex items-center gap-6 text-xs text-slate-600 dark:text-slate-300 tabular-nums">
                  <span>Dietary Fiber: {analysisResult.fiber} g</span>
                  <span aria-hidden="true">·</span>
                  <span>Sodium: {analysisResult.sodiumMg} mg</span>
                </div>

                <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-2">
                    Sample Detected Components
                  </p>
                  <ul className="space-y-1.5">
                    {analysisResult.ingredients.map((item) => (
                      <li
                        key={item}
                        className="text-sm text-slate-700 dark:text-slate-300 flex items-center gap-2"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#059669]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Log to Diary Action */}
                <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <label
                      htmlFor="scanner-meal-target"
                      className="text-xs font-medium text-slate-600 dark:text-slate-300"
                    >
                      Log under:
                    </label>
                    <select
                      id="scanner-meal-target"
                      value={targetMeal}
                      onChange={(e) => setTargetMeal(e.target.value as MealCategory)}
                      className="h-9 px-2.5 rounded-lg bg-slate-50 dark:bg-slate-800 text-xs font-medium text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700"
                    >
                      {(Object.keys(MEAL_CATEGORY_META) as MealCategory[]).map((m) => (
                        <option key={m} value={m}>
                          {MEAL_CATEGORY_META[m].label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {loggedConfirmation ? (
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#059669] dark:text-emerald-400">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Added to Food Diary</span>
                    </span>
                  ) : (
                    <Button variant="primary" size="sm" onClick={handleLogToDiary}>
                      Add Sample to Food Diary
                    </Button>
                  )}
                </div>
              </div>
            ) : (
              <div className="py-12 text-center space-y-2">
                <div className="w-11 h-11 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-400 flex items-center justify-center mx-auto">
                  <ScanLine className="w-5 h-5" />
                </div>
                <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
                  No sample analysis generated yet
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 max-w-xs mx-auto">
                  Upload a meal image or select a sample photo on the left, then click
                  Analyze Food to preview sample nutritional values.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
