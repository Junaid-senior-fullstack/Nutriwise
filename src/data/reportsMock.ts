import {
  AnalyticsRange,
  AnalyticsTrendPoint,
  HealthReportItem,
  ReportCategory,
} from '../types/reports';

export const REPORT_CATEGORIES: ReportCategory[] = [
  'All',
  'Blood Panel',
  'Metabolic & Lipid',
  'Nutrition Assessment',
  'Fitness & Body Comp',
  'General Wellness',
];

export const INITIAL_HEALTH_REPORTS: HealthReportItem[] = [
  {
    id: 'rep-1',
    title: 'Annual Preventive Blood Panel (Sample)',
    category: 'Blood Panel',
    date: 'Nov 18, 2026',
    fileName: 'sample_blood_panel_nov2026.pdf',
    fileType: 'pdf',
    fileSize: '420 KB',
    isDemoSample: true,
    markers: [
      { name: 'Vitamin D (25-OH)', value: '38 ng/mL', reference: '30–100 ng/mL', status: 'Nominal' },
      { name: 'Ferritin', value: '54 ng/mL', reference: '15–150 ng/mL', status: 'Nominal' },
      { name: 'Vitamin B12', value: '490 pg/mL', reference: '232–1245 pg/mL', status: 'Nominal' },
      { name: 'Fasting Glucose', value: '89 mg/dL', reference: '70–99 mg/dL', status: 'Nominal' },
    ],
    sampleExplanation: {
      overview:
        'Demo explanation: All sample illustrative markers shown in this preview fall within standard adult reference intervals, including fasting glucose and key micronutrients.',
      nutritionTakeaways: [
        'Maintain steady vitamin D intake via sunlight exposure, fortified foods, or fatty fish.',
        'Pair iron-rich plant or lean animal foods with vitamin C sources to support iron absorption.',
      ],
      clinicianQuestions: [
        'Should I repeat Vitamin D testing during late winter months?',
        'Are my current iron and B12 levels optimal for my weekly exercise volume?',
      ],
    },
  },
  {
    id: 'rep-2',
    title: 'Lipid & Cardiometabolic Screening (Sample)',
    category: 'Metabolic & Lipid',
    date: 'Oct 29, 2026',
    fileName: 'sample_lipid_profile_oct2026.pdf',
    fileType: 'pdf',
    fileSize: '315 KB',
    isDemoSample: true,
    markers: [
      { name: 'Total Cholesterol', value: '178 mg/dL', reference: '< 200 mg/dL', status: 'Nominal' },
      { name: 'HDL Cholesterol', value: '62 mg/dL', reference: '> 50 mg/dL', status: 'Nominal' },
      { name: 'LDL Cholesterol', value: '98 mg/dL', reference: '< 100 mg/dL', status: 'Nominal' },
      { name: 'Triglycerides', value: '88 mg/dL', reference: '< 150 mg/dL', status: 'Nominal' },
    ],
    sampleExplanation: {
      overview:
        'Demo explanation: This sample lipid panel illustrates favorable HDL and triglyceride levels alongside LDL within typical preventive guidelines.',
      nutritionTakeaways: [
        'Continue emphasizing soluble fiber (oats, legumes, flaxseed) and monounsaturated fats (olive oil, avocado).',
        'Keep added sugars modest to support steady triglyceride levels.',
      ],
      clinicianQuestions: [
        'How frequently should a routine lipid screening be repeated?',
        'Would ApoB testing add helpful preventive context at my next physical?',
      ],
    },
  },
  {
    id: 'rep-3',
    title: 'Quarterly Body Composition & Nutrition Audit (Sample)',
    category: 'Fitness & Body Comp',
    date: 'Oct 05, 2026',
    fileName: 'sample_body_comp_oct2026.png',
    fileType: 'image',
    fileSize: '1.1 MB',
    isDemoSample: true,
    markers: [
      { name: 'Body Weight', value: '63.4 kg', reference: 'Target 62–65 kg', status: 'Nominal' },
      { name: 'Estimated Lean Mass', value: '47.2 kg', reference: 'Maintained', status: 'Nominal' },
      { name: 'Resting Heart Rate', value: '68 bpm', reference: '60–100 bpm', status: 'Nominal' },
    ],
    sampleExplanation: {
      overview:
        'Demo explanation: Illustrative body composition metrics suggest preserved lean mass alongside gradual weight stabilization and steady resting heart rate.',
      nutritionTakeaways: [
        'Sustain 1.6–1.8 g/kg daily protein intake across 3–4 balanced meals to support lean tissue.',
        'Combine 2–3 weekly resistance sessions with Zone 2 aerobic walks.',
      ],
      clinicianQuestions: [
        'Is my current caloric intake well matched to my training recovery?',
      ],
    },
  },
];

export const DEFAULT_UPLOAD_SAMPLE_EXPLANATION = {
  overview:
    'Sample Demo Explanation: Because this preview does not perform real AI medical parsing on uploaded files, this placeholder summarizes how NutriWise organizes key lab values, dietary context, and clinician questions once connected to an authorized analysis service.',
  nutritionTakeaways: [
    'Review sodium, added sugar, and fiber targets alongside your clinician’s lab interpretation.',
    'Track hydration and meal timing consistently ahead of follow-up laboratory tests.',
  ],
  clinicianQuestions: [
    'Which markers in this report are most relevant to my current nutrition goals?',
    'Do any values warrant dietary adjustments or a scheduled follow-up check?',
  ],
};

export const ANALYTICS_DATASETS: Record<AnalyticsRange, AnalyticsTrendPoint[]> = {
  weekly: [
    { label: 'Mon', weightKg: 64.2, calories: 1980, calorieTarget: 2100, nutritionScore: 84, proteinGrams: 122, activityMinutes: 45, waterLiters: 2.3, wellnessTrend: 81, restingHr: 69 },
    { label: 'Tue', weightKg: 64.1, calories: 2110, calorieTarget: 2100, nutritionScore: 88, proteinGrams: 132, activityMinutes: 35, waterLiters: 2.5, wellnessTrend: 84, restingHr: 68 },
    { label: 'Wed', weightKg: 64.0, calories: 2040, calorieTarget: 2100, nutritionScore: 86, proteinGrams: 128, activityMinutes: 30, waterLiters: 2.1, wellnessTrend: 83, restingHr: 69 },
    { label: 'Thu', weightKg: 63.8, calories: 2090, calorieTarget: 2100, nutritionScore: 91, proteinGrams: 135, activityMinutes: 50, waterLiters: 2.6, wellnessTrend: 87, restingHr: 67 },
    { label: 'Fri', weightKg: 63.7, calories: 2180, calorieTarget: 2100, nutritionScore: 85, proteinGrams: 129, activityMinutes: 40, waterLiters: 2.4, wellnessTrend: 86, restingHr: 68 },
    { label: 'Sat', weightKg: 63.5, calories: 2020, calorieTarget: 2100, nutritionScore: 89, proteinGrams: 124, activityMinutes: 60, waterLiters: 2.7, wellnessTrend: 90, restingHr: 67 },
    { label: 'Sun', weightKg: 63.4, calories: 1940, calorieTarget: 2100, nutritionScore: 92, proteinGrams: 130, activityMinutes: 35, waterLiters: 2.5, wellnessTrend: 91, restingHr: 66 },
  ],
  monthly: [
    { label: 'Wk 1', weightKg: 64.8, calories: 2190, calorieTarget: 2100, nutritionScore: 76, proteinGrams: 112, activityMinutes: 190, waterLiters: 2.0, wellnessTrend: 76, restingHr: 71 },
    { label: 'Wk 2', weightKg: 64.4, calories: 2120, calorieTarget: 2100, nutritionScore: 81, proteinGrams: 120, activityMinutes: 225, waterLiters: 2.2, wellnessTrend: 80, restingHr: 70 },
    { label: 'Wk 3', weightKg: 64.0, calories: 2070, calorieTarget: 2100, nutritionScore: 85, proteinGrams: 126, activityMinutes: 255, waterLiters: 2.4, wellnessTrend: 85, restingHr: 69 },
    { label: 'Wk 4', weightKg: 63.4, calories: 2050, calorieTarget: 2100, nutritionScore: 89, proteinGrams: 130, activityMinutes: 295, waterLiters: 2.5, wellnessTrend: 89, restingHr: 67 },
  ],
  'three-months': [
    { label: 'Sep W1', weightKg: 66.2, calories: 2280, calorieTarget: 2150, nutritionScore: 70, proteinGrams: 102, activityMinutes: 150, waterLiters: 1.8, wellnessTrend: 71, restingHr: 73 },
    { label: 'Sep W3', weightKg: 65.7, calories: 2210, calorieTarget: 2150, nutritionScore: 74, proteinGrams: 108, activityMinutes: 175, waterLiters: 2.0, wellnessTrend: 74, restingHr: 72 },
    { label: 'Oct W1', weightKg: 65.2, calories: 2160, calorieTarget: 2100, nutritionScore: 78, proteinGrams: 116, activityMinutes: 200, waterLiters: 2.1, wellnessTrend: 78, restingHr: 71 },
    { label: 'Oct W3', weightKg: 64.7, calories: 2110, calorieTarget: 2100, nutritionScore: 82, proteinGrams: 122, activityMinutes: 220, waterLiters: 2.3, wellnessTrend: 82, restingHr: 70 },
    { label: 'Nov W1', weightKg: 64.1, calories: 2080, calorieTarget: 2100, nutritionScore: 86, proteinGrams: 127, activityMinutes: 250, waterLiters: 2.4, wellnessTrend: 86, restingHr: 68 },
    { label: 'Nov W3', weightKg: 63.4, calories: 2050, calorieTarget: 2100, nutritionScore: 90, proteinGrams: 131, activityMinutes: 295, waterLiters: 2.5, wellnessTrend: 89, restingHr: 67 },
  ],
  yearly: [
    { label: 'Jan', weightKg: 68.5, calories: 2350, calorieTarget: 2200, nutritionScore: 65, proteinGrams: 95, activityMinutes: 120, waterLiters: 1.7, wellnessTrend: 66, restingHr: 75 },
    { label: 'Feb', weightKg: 68.0, calories: 2310, calorieTarget: 2200, nutritionScore: 68, proteinGrams: 98, activityMinutes: 135, waterLiters: 1.8, wellnessTrend: 68, restingHr: 74 },
    { label: 'Mar', weightKg: 67.4, calories: 2260, calorieTarget: 2150, nutritionScore: 71, proteinGrams: 104, activityMinutes: 155, waterLiters: 1.9, wellnessTrend: 71, restingHr: 73 },
    { label: 'Apr', weightKg: 66.9, calories: 2220, calorieTarget: 2150, nutritionScore: 73, proteinGrams: 108, activityMinutes: 170, waterLiters: 2.0, wellnessTrend: 73, restingHr: 73 },
    { label: 'May', weightKg: 66.5, calories: 2190, calorieTarget: 2150, nutritionScore: 75, proteinGrams: 110, activityMinutes: 185, waterLiters: 2.1, wellnessTrend: 75, restingHr: 72 },
    { label: 'Jun', weightKg: 66.0, calories: 2170, calorieTarget: 2100, nutritionScore: 77, proteinGrams: 114, activityMinutes: 195, waterLiters: 2.2, wellnessTrend: 77, restingHr: 71 },
    { label: 'Jul', weightKg: 65.6, calories: 2140, calorieTarget: 2100, nutritionScore: 79, proteinGrams: 118, activityMinutes: 210, waterLiters: 2.3, wellnessTrend: 79, restingHr: 71 },
    { label: 'Aug', weightKg: 65.1, calories: 2120, calorieTarget: 2100, nutritionScore: 81, proteinGrams: 120, activityMinutes: 220, waterLiters: 2.3, wellnessTrend: 81, restingHr: 70 },
    { label: 'Sep', weightKg: 64.7, calories: 2100, calorieTarget: 2100, nutritionScore: 83, proteinGrams: 123, activityMinutes: 240, waterLiters: 2.4, wellnessTrend: 83, restingHr: 69 },
    { label: 'Oct', weightKg: 64.1, calories: 2080, calorieTarget: 2100, nutritionScore: 86, proteinGrams: 126, activityMinutes: 265, waterLiters: 2.4, wellnessTrend: 86, restingHr: 68 },
    { label: 'Nov', weightKg: 63.7, calories: 2060, calorieTarget: 2100, nutritionScore: 88, proteinGrams: 129, activityMinutes: 280, waterLiters: 2.5, wellnessTrend: 88, restingHr: 68 },
    { label: 'Dec', weightKg: 63.4, calories: 2040, calorieTarget: 2100, nutritionScore: 90, proteinGrams: 131, activityMinutes: 295, waterLiters: 2.5, wellnessTrend: 90, restingHr: 67 },
  ],
};
