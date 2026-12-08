import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import { NAV_GROUPS, NAV_ITEMS } from '../../config/navigation';
import { useNavigation } from '../../context/NavigationContext';
import { BrandMark } from './BrandMark';
import { NavIcon } from './NavIcon';

export function MobileDrawer() {
  const { activeRoute, navigate, isMobileDrawerOpen, closeMobileDrawer } = useNavigation();

  useEffect(() => {
    if (!isMobileDrawerOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeMobileDrawer();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [isMobileDrawerOpen, closeMobileDrawer]);

  return (
    <AnimatePresence>
      {isMobileDrawerOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeMobileDrawer}
            className="fixed inset-0 bg-slate-950/45 backdrop-blur-[2px]"
          />

          <motion.aside
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 34 }}
            className="relative z-10 flex flex-col w-[288px] max-w-[85vw] h-full bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 shadow-2xl"
          >
            <div className="h-16 px-4 flex items-center justify-between border-b border-slate-100 dark:border-slate-800 shrink-0">
              <BrandMark onClick={() => navigate('overview')} />
              <button
                type="button"
                onClick={closeMobileDrawer}
                aria-label="Close navigation menu"
                className="w-11 h-11 rounded-xl inline-flex items-center justify-center text-slate-500 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-white dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
              {NAV_GROUPS.map((group) => {
                const items = NAV_ITEMS.filter((item) => item.group === group.id);
                return (
                  <div key={group.id}>
                    <p className="px-3 mb-1.5 text-[11px] font-semibold tracking-wider text-slate-400 dark:text-slate-500">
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
                              className={`w-full min-h-[44px] flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                                isActive
                                  ? 'bg-emerald-50 text-[#065F46] border border-emerald-200/70 dark:bg-emerald-950/65 dark:text-emerald-300 dark:border-emerald-800/60'
                                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50 dark:text-slate-400 dark:hover:text-slate-100 dark:hover:bg-slate-800/60'
                              }`}
                            >
                              <span
                                className={`shrink-0 ${
                                  isActive
                                    ? 'text-[#059669] dark:text-emerald-400'
                                    : 'text-slate-400 dark:text-slate-500'
                                }`}
                              >
                                <NavIcon routeId={item.id} />
                              </span>
                              <span className="truncate">{item.label}</span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                );
              })}
            </nav>

            <div className="p-4 border-t border-slate-100 dark:border-slate-800 shrink-0">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Smarter Nutrition. Better Health.
              </p>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
