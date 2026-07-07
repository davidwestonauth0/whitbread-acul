import React from 'react';
import { useBrand } from '../context/BrandContext';
import { LanguageSwitcher } from './LanguageSwitcher';

const HotelIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"
    fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
    className={className}>
    <path d="M10 22v-6.57" />
    <path d="M12 11h.01" />
    <path d="M12 7h.01" />
    <path d="M14 15.43V22" />
    <path d="M15 16a5 5 0 0 0-6 0" />
    <path d="M16 11h.01" />
    <path d="M16 7h.01" />
    <path d="M8 11h.01" />
    <path d="M8 7h.01" />
    <rect x="4" y="2" width="16" height="20" rx="2" />
  </svg>
);

const BriefcaseIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"
    fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
    className={className}>
    <rect width="20" height="14" x="2" y="7" rx="2" />
    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
  </svg>
);

const BrandHeader: React.FC = () => {
  const brand = useBrand();
  const isB2b = brand.id === 'b2b';

  return (
    <header className="border-b bg-white">
      <div className="mx-auto px-4 py-3.5 flex items-center justify-between max-w-screen-xl">
        <a href={brand.siteUrl} className="flex items-center gap-2.5 text-lg font-bold text-gray-900">
          <div
            className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
            style={{ backgroundColor: brand.primary }}
          >
            {isB2b
              ? <BriefcaseIcon className="text-white" />
              : <HotelIcon className="text-white" />
            }
          </div>
          <span>{brand.appName}</span>
          {brand.appSubtext && (
            <span
              className="text-xs font-semibold px-1.5 py-0.5 rounded"
              style={{ backgroundColor: brand.primaryLight, color: brand.primary }}
            >
              {brand.appSubtext}
            </span>
          )}
        </a>

        <div className="flex items-center gap-4 text-sm text-gray-600">
          <a href={`${brand.siteUrl}/hotels`}
            className="hidden sm:block hover:text-gray-900 transition-colors">
            Hotels
          </a>
          <LanguageSwitcher />
        </div>
      </div>
    </header>
  );
};

export default BrandHeader;
