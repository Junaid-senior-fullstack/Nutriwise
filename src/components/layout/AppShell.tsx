import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useNavigation } from '../../context/NavigationContext';
import { Header } from './Header';
import { MobileDrawer } from './MobileDrawer';
import { Sidebar } from './Sidebar';

export function AppShell({ children }: { children: React.ReactNode }) {
  const { activeRoute } = useNavigation();

  return (
    <div className="min-h-screen flex overflow-x-hidden bg-[#F8FAFC] dark:bg-[#090F1A] text-slate-900 dark:text-slate-100 transition-colors duration-200">
      <Sidebar />
      <MobileDrawer />

      <div className="flex-1 flex flex-col min-w-0">
        <Header />
        <main className="flex-1 w-full max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeRoute}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
