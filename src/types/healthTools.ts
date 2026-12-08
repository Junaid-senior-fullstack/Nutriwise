export type UnitSystem = 'feet' | 'metric' | 'imperial';

export type BmiCategoryId = 'underweight' | 'healthy' | 'overweight' | 'obesity';

export type SymptomSeverity = 'mild' | 'moderate' | 'severe';

export type SymptomOnset =
  | 'today'
  | '2-3-days'
  | '4-7-days'
  | 'over-week'
  | 'recurring'
  | 'custom';

export type SymptomUrgencyLevel = 'routine' | 'monitor' | 'urgent';

export interface SymptomCheckRequest {
  symptoms: string[];
  onset: string;
  severity: SymptomSeverity;
  additionalSymptoms: string[];
  notes?: string;
  hasClientRedFlag?: boolean;
  nutritionContext?: {
    calories: number;
    calorieTarget: number;
    protein: number;
    proteinTarget: number;
    carbs: number;
    carbsTarget: number;
    fat: number;
    fatTarget: number;
  };
}

export interface SymptomAnalysisResult {
  urgencyLevel: SymptomUrgencyLevel;
  headline: string;
  summary: string;
  possibleFactors: string[];
  selfCareTips: string[];
  whenToSeekCare: string[];
  questionsForDoctor: string[];
  model?: string;
}

export type FitnessGoalId = 'fat-loss' | 'strength' | 'endurance' | 'mobility';

export type ActivityLevelId = 'beginner' | 'intermediate' | 'active';

export type WorkoutCategory = 'All' | 'Strength' | 'Cardio' | 'Mobility' | 'Core';

export interface ExerciseItem {
  id: string;
  name: string;
  category: Exclude<WorkoutCategory, 'All'>;
  targetArea: string;
  prescription: string;
  durationMin: number;
  estimatedKcal: number;
  intensity: 'Low' | 'Moderate' | 'Vigorous';
  goalTags: FitnessGoalId[];
}

export interface WeeklyWorkoutDay {
  day: string;
  shortDay: string;
  focus: string;
  category: Exclude<WorkoutCategory, 'All'> | 'Rest';
  durationMin: number;
  estimatedKcal: number;
  completed: boolean;
}

export type ReminderCategory = 'water' | 'meal' | 'exercise';

export interface HealthReminderItem {
  id: string;
  category: ReminderCategory;
  title: string;
  time: string;
  cadence: 'Daily' | 'Weekdays' | 'Custom';
  note: string;
  completed: boolean;
}
