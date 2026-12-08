import { AppShell } from './components/layout/AppShell';
import { AiHealthChatPage } from './components/pages/AiHealthChatPage';
import { BmiCalculatorPage } from './components/pages/BmiCalculatorPage';
import { DashboardPage } from './components/pages/DashboardPage';
import { DietPlannerPage } from './components/pages/DietPlannerPage';
import { FitnessPlannerPage } from './components/pages/FitnessPlannerPage';
import { FoodScannerPage } from './components/pages/FoodScannerPage';
import { HealthReportsPage } from './components/pages/HealthReportsPage';
import { NutritionPage } from './components/pages/NutritionPage';
import { RemindersPage } from './components/pages/RemindersPage';
import { SettingsPage } from './components/pages/SettingsPage';
import { SymptomCheckerPage } from './components/pages/SymptomCheckerPage';
import { NavigationProvider, useNavigation } from './context/NavigationContext';
import { NutritionProvider } from './context/NutritionContext';
import { ThemeProvider } from './context/ThemeContext';

function ActiveModuleRouter() {
  const { activeRoute } = useNavigation();

  switch (activeRoute) {
    case 'overview':
      return <DashboardPage />;
    case 'ai-chat':
      return <AiHealthChatPage />;
    case 'nutrition':
      return <NutritionPage />;
    case 'food-scanner':
      return <FoodScannerPage />;
    case 'diet-planner':
      return <DietPlannerPage />;
    case 'bmi-calculator':
      return <BmiCalculatorPage />;
    case 'symptom-checker':
      return <SymptomCheckerPage />;
    case 'health-reports':
      return <HealthReportsPage />;
    case 'fitness':
      return <FitnessPlannerPage />;
    case 'reminders':
      return <RemindersPage />;
    case 'settings':
      return <SettingsPage />;
    default:
      return <DashboardPage />;
  }
}

export default function App() {
  return (
    <ThemeProvider>
      <NavigationProvider>
        <NutritionProvider>
          <AppShell>
            <ActiveModuleRouter />
          </AppShell>
        </NutritionProvider>
      </NavigationProvider>
    </ThemeProvider>
  );
}
