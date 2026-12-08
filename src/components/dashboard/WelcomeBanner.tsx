import { ArrowRight, Compass } from 'lucide-react';
import { useNavigation } from '../../context/NavigationContext';
import { Button, Card } from '../ui';

const WELCOME_ILLUSTRATION_URL =
  '/src/assets/images/welcome_health_illustration_1796225745534.jpg';

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

interface WelcomeBannerProps {
  onExploreJourney: () => void;
}

export function WelcomeBanner({ onExploreJourney }: WelcomeBannerProps) {
  const { navigate } = useNavigation();

  return (
    <Card className="overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Left Copy & Actions */}
        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div>
            <p className="text-xs font-medium text-[#059669] dark:text-emerald-400">
              Daily Wellness Brief · Demo Overview
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white mt-2 text-balance">
              {getGreeting()}, Elena
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-3 max-w-xl leading-relaxed">
              Consistent, balanced habits build lasting metabolic health. Your sample daily
              nutrition and hydration pacing are tracking steadily toward your weekly goals.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button
              variant="primary"
              onClick={onExploreJourney}
              leftIcon={<Compass className="w-4 h-4" />}
            >
              Explore Health Journey
            </Button>
            <Button
              variant="outline"
              onClick={() => navigate('diet-planner')}
              rightIcon={<ArrowRight className="w-4 h-4" />}
            >
              View Diet Plan
            </Button>
          </div>
        </div>

        {/* Right Healthcare Illustration */}
        <div className="lg:col-span-5 relative min-h-[210px] sm:min-h-[240px] lg:min-h-full bg-emerald-50/70 dark:bg-slate-800/70 border-t lg:border-t-0 lg:border-l border-slate-100 dark:border-slate-800 flex items-center justify-center overflow-hidden">
          <img
            src={WELCOME_ILLUSTRATION_URL}
            alt="Balanced fresh nutrition bowl and biometric wellness line illustration"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover lg:absolute lg:inset-0 dark:opacity-90"
          />
          <div
            className="pointer-events-none hidden dark:block absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-slate-900/35"
            aria-hidden="true"
          />
        </div>
      </div>
    </Card>
  );
}
