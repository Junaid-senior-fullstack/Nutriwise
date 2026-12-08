import { motion } from 'motion/react';
import { NAV_GROUPS, NAV_ITEMS } from '../../config/navigation';
import { useNavigation } from '../../context/NavigationContext';
import { BrandMark } from './BrandMark';
import { NavIcon } from './NavIcon';

export function Sidebar() {
  const { activeRoute, navigate } = useNavigation();

  return (
    <aside
      aria-label="Primary Sidebar Navigation"
      className="hidden lg:flex lg:flex-col lg:w-[264px] lg:shrink-0 h-screen sticky top-0 bg-white dark:bg-slate-900 border-r border-slate-200/85 dark:border-slate-800 transition-colors duration-200"
    >
      <div className="h-16 px-5 flex items-center border-b border-slate-100 dark:border-slate-800/80 shrink-0">
        <BrandMark onClick={() => navigate('overview')} />
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-5 space-y-6">
        {NAV_GROUPS.map((group) => {
          const items = NAV_ITEMS.filter((item) => item.group === group.id);
          return (
            <div key={group.id}>
              <p className="px-3 mb-2 text-[11px] font-semibold tracking-wider text-slate-400 dark:text-slate-500">
                {group.label}
              </p>
              <ul className="space-y-1">
                {items.map((item) => {
                  const isActive = activeRoute === item.id;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => navigate(item.id)}
                        aria-current={isActive ? 'page' : undefined}
                        className={`relative w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] ${
                          isActive
                            ? 'text-[#065F46] dark:text-emerald-300'
                            : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50 dark:text-slate-400 dark:hover:text-slate-100 dark:hover:bg-slate-800/60'
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="sidebarActiveBg"
                            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                            className="absolute inset-0 rounded-xl bg-emerald-50 dark:bg-emerald-950/65 border border-emerald-200/70 dark:border-emerald-800/60"
                            aria-hidden="true"
                          />
                        )}
                        <span
                          className={`relative z-10 shrink-0 transition-colors ${
                            isActive
                              ? 'text-[#059669] dark:text-emerald-400'
                              : 'text-slate-400 dark:text-slate-500'
                          }`}
                        >
                          <NavIcon routeId={item.id} />
                        </span>
                        <span className="relative z-10 truncate">{item.label}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-100 dark:border-slate-800/80 shrink-0">
        <div className="px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/70 dark:border-slate-800">
          <p className="font-display text-xs font-semibold text-slate-900 dark:text-slate-100">
            NutriWise Platform
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Smarter Nutrition. Better Health.
          </p>
        </div>
      </div>
    </aside>
  );
}
