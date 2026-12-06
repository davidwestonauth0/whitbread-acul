import React from 'react';
import { useBrand } from '../context/BrandContext';

const ACUL_ORIGIN = (() => {
  if (typeof document !== 'undefined') {
    const currentSrc = (document.currentScript as HTMLScriptElement | null)?.src;
    if (currentSrc) {
      try {
        return new URL(currentSrc).origin;
      } catch {
        // ignore invalid URL
      }
    }
    const scriptEl = document.querySelector<HTMLScriptElement>('script[src*="whitbread-acul"]');
    if (scriptEl?.src) {
      try {
        return new URL(scriptEl.src).origin;
      } catch {
        // ignore invalid URL
      }
    }
  }
  return 'https://whitbread-acul.westondemos.co.uk';
})();

const heroImageUrl = `${ACUL_ORIGIN}/images/hotel-hero.jpg`;

const CheckIcon: React.FC = () => (
  <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
  </svg>
);

export const WelcomeSection: React.FC = () => {
  const brand = useBrand();

  return (
    <div
      className="hidden md:flex md:w-5/12 lg:w-2/5 flex-col relative overflow-hidden"
      style={{ backgroundColor: brand.panelBg }}
    >
      <img
        src={heroImageUrl}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(180deg, ${brand.panelBg}66 0%, ${brand.panelBg}b8 50%, ${brand.panelBg}e6 100%)`,
        }}
      />

      <div className="relative flex flex-col justify-center flex-1 px-10 py-16 lg:px-14 drop-shadow">
        <h2
          className="text-3xl lg:text-4xl font-bold mb-4 leading-tight"
          style={{ color: brand.panelText }}
        >
          {brand.promoHeadline}
        </h2>
        <p
          className="text-sm leading-relaxed mb-10"
          style={{ color: `${brand.panelText}e6` }}
        >
          {brand.promoSubline}
        </p>

        <ul className="space-y-6">
          {brand.promoBenefits.map((benefit, i) => (
            <li key={i} className="flex items-start gap-4">
              <div
                className="flex-shrink-0 w-9 h-9 rounded-lg flex items-center justify-center mt-0.5 backdrop-blur-sm"
                style={{ backgroundColor: brand.panelMuted, color: brand.panelText }}
              >
                <CheckIcon />
              </div>
              <div>
                <p className="font-semibold text-sm leading-snug" style={{ color: brand.panelText }}>
                  {benefit.title}
                </p>
                <p className="text-sm mt-1 leading-relaxed" style={{ color: `${brand.panelText}d9` }}>
                  {benefit.body}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div
        className="relative h-1.5 w-full opacity-30"
        style={{ background: `linear-gradient(to right, ${brand.panelText}00, ${brand.panelText}, ${brand.panelText}00)` }}
      />
    </div>
  );
};
