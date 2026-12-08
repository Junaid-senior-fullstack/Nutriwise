export type RouteId =
  | 'overview'
  | 'ai-chat'
  | 'nutrition'
  | 'food-scanner'
  | 'bmi-calculator'
  | 'diet-planner'
  | 'symptom-checker'
  | 'health-reports'
  | 'fitness'
  | 'reminders'
  | 'settings';

export type NavGroupId = 'core' | 'intelligence' | 'planning' | 'system';

export interface NavItemConfig {
  id: RouteId;
  label: string;
  path: string;
  group: NavGroupId;
  subtitle: string;
  description: string;
  keywords: string[];
}

export interface NavGroupConfig {
  id: NavGroupId;
  label: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  detail: string;
  timestamp: string;
  category: 'nutrition' | 'hydration' | 'activity' | 'report';
  unread: boolean;
  targetRoute: RouteId;
}
