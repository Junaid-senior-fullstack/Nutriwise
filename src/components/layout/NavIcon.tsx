import {
  Apple,
  BellRing,
  Calculator,
  CalendarRange,
  Dumbbell,
  FileBarChart2,
  LayoutDashboard,
  MessageSquareHeart,
  ScanLine,
  Settings,
  Stethoscope,
} from 'lucide-react';
import { RouteId } from '../../types/navigation';

interface NavIconProps {
  routeId: RouteId;
  className?: string;
}

export function NavIcon({ routeId, className = 'w-[18px] h-[18px]' }: NavIconProps) {
  switch (routeId) {
    case 'overview':
      return <LayoutDashboard className={className} aria-hidden="true" />;
    case 'ai-chat':
      return <MessageSquareHeart className={className} aria-hidden="true" />;
    case 'nutrition':
      return <Apple className={className} aria-hidden="true" />;
    case 'food-scanner':
      return <ScanLine className={className} aria-hidden="true" />;
    case 'bmi-calculator':
      return <Calculator className={className} aria-hidden="true" />;
    case 'diet-planner':
      return <CalendarRange className={className} aria-hidden="true" />;
    case 'symptom-checker':
      return <Stethoscope className={className} aria-hidden="true" />;
    case 'health-reports':
      return <FileBarChart2 className={className} aria-hidden="true" />;
    case 'fitness':
      return <Dumbbell className={className} aria-hidden="true" />;
    case 'reminders':
      return <BellRing className={className} aria-hidden="true" />;
    case 'settings':
      return <Settings className={className} aria-hidden="true" />;
  }
}
