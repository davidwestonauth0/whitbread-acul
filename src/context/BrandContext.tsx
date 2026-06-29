import React, { createContext, useContext, useMemo } from 'react';
import { BrandConfig, detectBrand } from '../config/brands';

const BrandContext = createContext<BrandConfig | null>(null);

export const BrandProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const brand = useMemo(() => detectBrand(), []);

  // Inject CSS variables on root so all components can reference them
  React.useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--brand-primary', brand.primary);
    root.style.setProperty('--brand-primary-hover', brand.primaryHover);
    root.style.setProperty('--brand-primary-fg', brand.primaryFg);
    root.style.setProperty('--brand-primary-light', brand.primaryLight);
    root.style.setProperty('--brand-panel-bg', brand.panelBg);
    root.style.setProperty('--brand-panel-text', brand.panelText);
    root.style.setProperty('--brand-panel-muted', brand.panelMuted);
  }, [brand]);

  return <BrandContext.Provider value={brand}>{children}</BrandContext.Provider>;
};

export function useBrand(): BrandConfig {
  const ctx = useContext(BrandContext);
  if (!ctx) throw new Error('useBrand must be used inside BrandProvider');
  return ctx;
}
