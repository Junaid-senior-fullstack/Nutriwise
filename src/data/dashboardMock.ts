import { RouteId } from '../types/navigation';

export interface ProgressPoint {
  label: string;
  wellnessScore: number;
  weightKg: number;
}

export const WEEKLY_PROGRESS_DATA: ProgressPoint[] = [
  { label: 'Mon', wellnessScore: 76, weightKg: 64.2 },
  { label: 'Tue', wellnessScore: 80, weightKg: 64.1 },
  { label: 'Wed', wellnessScore: 78, weightKg: 64.0 },
  { label: 'Thu', wellnessScore: 84, weightKg: 63.8 },
  { label: 'Fri', wellnessScore: 87, weightKg: 63.7 },
  { label: 'Sat', wellnessScore: 85, weightKg: 63.6 },
  { label: 'Sun', wellnessScore: 90, weightKg: 63.4 },
];

export const MONTHLY_PROGRESS_DATA: ProgressPoint[] = [
  { label: 'Wk 1', wellnessScore: 71, weightKg: 64.8 },
  { label: 'Wk 2', wellnessScore: 75, weightKg: 64.5 },
  { label: 'Wk 3', wellnessScore: 79, weightKg: 64.2 },
  { label: 'Wk 4', wellnessScore: 82, weightKg: 63.9 },
  { label: 'Wk 5', wellnessScore: 86, weightKg: 63.6 },
  { label: 'Wk 6', wellnessScore: 89, weightKg: 63.4 },
];

export interface DashboardReminder {
  id: string;
  type: 'water' | 'meal' | 'exercise';
  title: string;
  time: string;
  detail: string;
  completed: boolean;
}

export const INITIAL_REMINDERS: DashboardReminder[] = [
  {
    id: 'rem-water',
    type: 'water',
    title: 'Afternoon Water Intake',
    time: '2:00 PM',
    detail: 'Drink 250 ml filtered water to stay on hydration pace',
    completed: true,
  },
  {
    id: 'rem-meal',
    type: 'meal',
    title: 'Balanced Dinner Prep',
    time: '6:30 PM',
    detail: 'Grilled salmon, quinoa, and roasted greens (560 kcal)',
    completed: false,
  },
  {
    id: 'rem-exercise',
    type: 'exercise',
    title: 'Evening Brisk Walk',
    time: '5:15 PM',
    detail: '30-minute Zone 2 walk to reach 10,000 daily steps',
    completed: false,
  },
];

export interface QuickToolItem {
  id: RouteId;
  title: string;
  description: string;
}

export const QUICK_TOOLS: QuickToolItem[] = [
  {
    id: 'food-scanner',
    title: 'Food Scanner',
    description: 'Inspect nutrition labels and meal macro estimates.',
  },
  {
    id: 'bmi-calculator',
    title: 'BMI Calculator',
    description: 'Check Body Mass Index and daily energy baselines.',
  },
  {
    id: 'diet-planner',
    title: 'Diet Planner',
    description: 'Organize balanced weekly meals and grocery lists.',
  },
  {
    id: 'symptom-checker',
    title: 'Symptom Checker',
    description: 'Correlate digestion, sleep, and energy patterns.',
  },
  {
    id: 'health-reports',
    title: 'Health Reports',
    description: 'Review longitudinal nutrition and weight trends.',
  },
  {
    id: 'fitness',
    title: 'Fitness Planner',
    description: 'Coordinate active workouts with recovery nutrition.',
  },
];

export const AI_SUGGESTED_QUESTIONS = [
  'High-protein dinner ideas under 600 kcal?',
  'How much water should I drink before evening?',
  'Best post-walk recovery snack for steady energy?',
];
