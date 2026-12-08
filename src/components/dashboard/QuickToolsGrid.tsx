import { ArrowRight } from 'lucide-react';
import { QUICK_TOOLS } from '../../data/dashboardMock';
import { useNavigation } from '../../context/NavigationContext';
import { NavIcon } from '../layout/NavIcon';
import { Card } from '../ui';

export function QuickToolsGrid() {
  const { navigate } = useNavigation();

  return (
    <section aria-label="Quick Health Tools" className="space-y-4">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
            Quick Tools
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            Launch specialized NutriWise analyzers, calculators, and planning workspaces.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {QUICK_TOOLS.map((tool) => (
          <Card
            key={tool.id}
            interactive
            padding="md"
            onClick={() => navigate(tool.id)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                navigate(tool.id);
              }
            }}
            className="group flex items-start justify-between gap-4"
          >
            <div className="flex items-start gap-3.5 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/70 text-[#059669] dark:text-emerald-400 flex items-center justify-center shrink-0 group-hover:bg-[#059669] group-hover:text-white dark:group-hover:bg-emerald-600 transition-colors">
                <NavIcon routeId={tool.id} className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="font-display text-sm font-semibold text-slate-900 dark:text-white truncate">
                  {tool.title}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                  {tool.description}
                </p>
              </div>
            </div>

            <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-[#059669] dark:text-slate-600 dark:group-hover:text-emerald-400 transition-transform group-hover:translate-x-0.5 shrink-0 mt-1" />
          </Card>
        ))}
      </div>
    </section>
  );
}
