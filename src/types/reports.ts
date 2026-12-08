export type ReportCategory =
  | 'All'
  | 'Blood Panel'
  | 'Metabolic & Lipid'
  | 'Nutrition Assessment'
  | 'Fitness & Body Comp'
  | 'General Wellness';

export type AnalyticsRange = 'weekly' | 'monthly' | 'three-months' | 'yearly';

export interface ReportMarker {
  name: string;
  value: string;
  reference: string;
  status: 'Nominal' | 'Borderline' | 'Review';
}

export interface HealthReportItem {
  id: string;
  title: string;
  category: Exclude<ReportCategory, 'All'>;
  date: string;
  fileName: string;
  fileType: 'pdf' | 'image';
  fileSize: string;
  previewUrl?: string;
  isDemoSample: boolean;
  markers: ReportMarker[];
  sampleExplanation: {
    overview: string;
    nutritionTakeaways: string[];
    clinicianQuestions: string[];
  };
}

export interface AnalyticsTrendPoint {
  label: string;
  weightKg: number;
  calories: number;
  calorieTarget: number;
  nutritionScore: number;
  proteinGrams: number;
  activityMinutes: number;
  waterLiters: number;
  wellnessTrend: number;
  restingHr: number;
}
