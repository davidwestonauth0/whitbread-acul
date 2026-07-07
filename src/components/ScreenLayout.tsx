import React from 'react';
import BrandHeader from './BrandHeader';
import { WelcomeSection } from './WelcomeSection';
import { useBrand } from '../context/BrandContext';

const BackArrow: React.FC = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
  </svg>
);

interface ScreenLayoutProps {
  children: React.ReactNode;
  showBack?: boolean;
  backUrl?: string;
}

export const ScreenLayout: React.FC<ScreenLayoutProps> = ({
  children,
  showBack = false,
  backUrl,
}) => {
  const brand = useBrand();
  const href = backUrl ?? brand.siteUrl;

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <BrandHeader />
      <div className="flex flex-1">
        <WelcomeSection />
        <div className="w-full md:w-7/12 lg:w-3/5 bg-white flex flex-col">
          <div className="flex-grow flex items-center justify-center py-10 px-6 sm:px-10">
            <div className="w-full max-w-sm">
              {showBack && (
                <a
                  href={href}
                  className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-800 mb-8 transition-colors"
                >
                  <BackArrow />
                  Back
                </a>
              )}
              {children}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
