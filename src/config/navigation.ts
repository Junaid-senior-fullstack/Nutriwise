import { NavGroupConfig, NavItemConfig, NotificationItem, RouteId } from '../types/navigation';

export const NAV_GROUPS: NavGroupConfig[] = [
  { id: 'core', label: 'Workspace' },
  { id: 'intelligence', label: 'Nutrition & Analysis' },
  { id: 'planning', label: 'Coaching & Activity' },
  { id: 'system', label: 'Preferences' },
];

export const NAV_ITEMS: NavItemConfig[] = [
  {
    id: 'overview',
    label: 'Overview',
    path: '/',
    group: 'core',
    subtitle: 'Daily health & nutrition command center',
    description:
      'Unified workspace connecting your daily nutrition targets, hydration, biometric trends, and personalized health modules.',
    keywords: ['dashboard', 'home', 'summary', 'overview', 'vitals'],
  },
  {
    id: 'ai-chat',
    label: 'AI Health Chat',
    path: '/ai-chat',
    group: 'intelligence',
    subtitle: 'Conversational nutrition & wellness guidance',
    description:
      'Ask evidence-informed questions about meal balance, macro distribution, hydration, and everyday dietary habits.',
    keywords: ['chat', 'assistant', 'coach', 'nutritionist', 'questions'],
  },
  {
    id: 'nutrition',
    label: 'Nutrition',
    path: '/nutrition',
    group: 'intelligence',
    subtitle: 'Macro, micronutrient & meal intake log',
    description:
      'Track daily meals, macronutrient splits, fiber intake, and key vitamins with clean analytical breakdowns.',
    keywords: ['calories', 'macros', 'protein', 'carbs', 'fats', 'meals', 'food log'],
  },
  {
    id: 'food-scanner',
    label: 'Food Scanner',
    path: '/food-scanner',
    group: 'intelligence',
    subtitle: 'Meal & nutrition label recognition',
    description:
      'Inspect packaged nutrition labels or plated meals to review estimated energy, ingredients, and allergen alerts.',
    keywords: ['scanner', 'barcode', 'camera', 'label', 'photo', 'meal scan'],
  },
  {
    id: 'bmi-calculator',
    label: 'BMI Calculator',
    path: '/bmi-calculator',
    group: 'intelligence',
    subtitle: 'Body mass, BMR & metabolic estimators',
    description:
      'Calculate Body Mass Index, basal metabolic rate, and estimated daily energy expenditure across metric and imperial units.',
    keywords: ['bmi', 'bmr', 'tdee', 'weight', 'height', 'body mass'],
  },
  {
    id: 'diet-planner',
    label: 'Diet Planner',
    path: '/diet-planner',
    group: 'planning',
    subtitle: 'Structured weekly meal schedules & prep',
    description:
      'Build balanced 7-day meal plans tailored to your dietary preferences, macro goals, and preparation schedule.',
    keywords: ['diet', 'meal plan', 'recipes', 'weekly', 'grocery', 'menu'],
  },
  {
    id: 'symptom-checker',
    label: 'Symptom Checker',
    path: '/symptom-checker',
    group: 'planning',
    subtitle: 'Structured wellness & dietary correlation check',
    description:
      'Review everyday digestive, energy, and recovery symptoms alongside dietary triggers and evidence-based care guidance.',
    keywords: ['symptoms', 'triage', 'fatigue', 'digestion', 'wellness check'],
  },
  {
    id: 'health-reports',
    label: 'Health Reports',
    path: '/health-reports',
    group: 'planning',
    subtitle: 'Longitudinal nutrition & biometric analytics',
    description:
      'Inspect weekly and monthly trends across calorie consistency, sleep recovery, weight trajectory, and dietary quality.',
    keywords: ['reports', 'analytics', 'charts', 'trends', 'export', 'pdf'],
  },
  {
    id: 'fitness',
    label: 'Fitness & Workout',
    path: '/fitness',
    group: 'planning',
    subtitle: 'Training load, active energy & recovery',
    description:
      'Coordinate strength, cardio, and mobility sessions with your daily nutrition and recovery fuel targets.',
    keywords: ['fitness', 'workout', 'exercise', 'training', 'steps', 'cardio'],
  },
  {
    id: 'reminders',
    label: 'Reminders',
    path: '/reminders',
    group: 'system',
    subtitle: 'Hydration, supplement & meal timing alerts',
    description:
      'Manage calm, consistent daily schedules for hydration intervals, balanced meals, supplements, and movement breaks.',
    keywords: ['reminders', 'alerts', 'hydration', 'schedule', 'notifications'],
  },
  {
    id: 'settings',
    label: 'Settings',
    path: '/settings',
    group: 'system',
    subtitle: 'Profile, units, theme & preferences',
    description:
      'Configure your display theme, measurement units, dietary profile preferences, and workspace notifications.',
    keywords: ['settings', 'preferences', 'theme', 'dark mode', 'profile', 'units'],
  },
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    title: 'Afternoon Hydration Check',
    detail: '250 ml water interval scheduled to keep your daily 2.5 L goal on pace.',
    timestamp: '14 min ago',
    category: 'hydration',
    unread: true,
    targetRoute: 'reminders',
  },
  {
    id: 'notif-2',
    title: 'Weekly Nutrition Summary Ready',
    detail: 'Protein consistency reached 94% across the past 7 days.',
    timestamp: '2 hours ago',
    category: 'report',
    unread: true,
    targetRoute: 'health-reports',
  },
  {
    id: 'notif-3',
    title: 'Evening Meal Plan Prepared',
    detail: 'Herb-crusted salmon with quinoa and steamed greens is queued for dinner.',
    timestamp: 'Yesterday',
    category: 'nutrition',
    unread: false,
    targetRoute: 'diet-planner',
  },
];

export function getNavItemById(id: RouteId): NavItemConfig {
  return NAV_ITEMS.find((item) => item.id === id) ?? NAV_ITEMS[0];
}

export function getRouteIdFromPath(pathname: string): RouteId {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  const match = NAV_ITEMS.find((item) => item.path === normalized);
  return match ? match.id : 'overview';
}
