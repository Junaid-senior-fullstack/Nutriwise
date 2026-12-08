import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { getNavItemById, getRouteIdFromPath } from '../config/navigation';
import { NavItemConfig, RouteId } from '../types/navigation';

interface NavigationContextValue {
  activeRoute: RouteId;
  activeItem: NavItemConfig;
  navigate: (routeId: RouteId) => void;
  isMobileDrawerOpen: boolean;
  openMobileDrawer: () => void;
  closeMobileDrawer: () => void;
  toggleMobileDrawer: () => void;
}

const NavigationContext = createContext<NavigationContextValue | undefined>(undefined);

export function NavigationProvider({ children }: { children: React.ReactNode }) {
  const [activeRoute, setActiveRoute] = useState<RouteId>(() =>
    typeof window !== 'undefined' ? getRouteIdFromPath(window.location.pathname) : 'overview'
  );
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);

  useEffect(() => {
    const handlePopState = () => {
      setActiveRoute(getRouteIdFromPath(window.location.pathname));
      setIsMobileDrawerOpen(false);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((routeId: RouteId) => {
    const target = getNavItemById(routeId);
    setActiveRoute(routeId);
    setIsMobileDrawerOpen(false);

    if (typeof window !== 'undefined') {
      const currentNormalized = window.location.pathname.replace(/\/+$/, '') || '/';
      if (currentNormalized !== target.path) {
        window.history.pushState({ routeId }, '', target.path);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const openMobileDrawer = useCallback(() => setIsMobileDrawerOpen(true), []);
  const closeMobileDrawer = useCallback(() => setIsMobileDrawerOpen(false), []);
  const toggleMobileDrawer = useCallback(
    () => setIsMobileDrawerOpen((prev) => !prev),
    []
  );

  const activeItem = getNavItemById(activeRoute);

  return (
    <NavigationContext.Provider
      value={{
        activeRoute,
        activeItem,
        navigate,
        isMobileDrawerOpen,
        openMobileDrawer,
        closeMobileDrawer,
        toggleMobileDrawer,
      }}
    >
      {children}
    </NavigationContext.Provider>
  );
}

export function useNavigation(): NavigationContextValue {
  const ctx = useContext(NavigationContext);
  if (!ctx) {
    throw new Error('useNavigation must be used within a NavigationProvider');
  }
  return ctx;
}
