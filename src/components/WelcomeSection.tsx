import React from 'react';
import { useBrand } from '../context/BrandContext';

const CheckIcon: React.FC = () => (
  <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
  </svg>
);

export const WelcomeSection: React.FC = () => {
  const brand = useBrand();

  return (
    <div
      className="hidden md:flex md:w-5/12 lg:w-2/5 flex-col justify-between relative"
      style={{ backgroundColor: brand.panelBg }}
    >
      <div className="flex flex-col justify-center flex-1 p-10 lg:p-12">
        <div className="max-w-xs">
          <h2
            className="text-2xl lg:text-3xl font-bold mb-3 leading-tight"
            style={{ color: brand.panelText }}
          >
            {brand.promoHeadline}
          </h2>
          <p
            className="text-sm leading-relaxed mb-8"
            style={{ color: `${brand.panelText}cc` }}
          >
            {brand.promoSubline}
          </p>

          <ul className="space-y-5">
            {brand.promoBenefits.map((benefit, i) => (
              <li key={i} className="flex items-start gap-3">
                <div
                  className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center mt-0.5"
                  style={{ backgroundColor: brand.panelMuted, color: brand.panelText }}
                >
                  <CheckIcon />
                </div>
                <div>
                  <p className="font-semibold text-sm" style={{ color: brand.panelText }}>
                    {benefit.title}
                  </p>
                  <p className="text-sm mt-0.5" style={{ color: `${brand.panelText}b3` }}>
                    {benefit.body}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Subtle bottom decoration */}
      <div
        className="h-1.5 w-full opacity-30"
        style={{ background: `linear-gradient(to right, ${brand.panelText}00, ${brand.panelText}, ${brand.panelText}00)` }}
      />
    </div>
  );
};
