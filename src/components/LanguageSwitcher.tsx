import React from 'react';

declare global {
  interface Window {
    universal_login_context?: {
      tenant?: { enabled_locales?: string[] };
      transaction?: { state?: string; locale?: string };
    };
  }
}

const LOCALE_NAMES: Record<string, string> = {
  en: 'English',
  fr: 'Français',
  de: 'Deutsch',
  es: 'Español',
  pt: 'Português',
  it: 'Italiano',
  nl: 'Nederlands',
  pl: 'Polski',
  ja: '日本語',
  zh: '中文',
  ko: '한국어',
  ar: 'العربية',
};

function displayName(locale: string): string {
  const base = locale.toLowerCase().split('-')[0];
  return LOCALE_NAMES[base] ?? locale.toUpperCase();
}

export const LanguageSwitcher: React.FC = () => {
  const ctx = window.universal_login_context;
  const locales = ctx?.tenant?.enabled_locales ?? [];
  const current = ctx?.transaction?.locale ?? '';
  const state = ctx?.transaction?.state ?? '';

  if (locales.length <= 1) return null;

  const handleChange = (language: string) => {
    if (language === current) return;
    const form = document.createElement('form');
    form.method = 'POST';
    form.action = '';
    const fields: Record<string, string> = {
      state,
      action: 'change-language',
      language,
      persist: 'session',
      'acul-sdk': '@auth0/auth0-acul-js@1.12.0',
    };
    Object.entries(fields).forEach(([name, value]) => {
      const input = document.createElement('input');
      input.type = 'hidden';
      input.name = name;
      input.value = value;
      form.appendChild(input);
    });
    document.body.appendChild(form);
    form.submit();
  };

  return (
    <div className="relative inline-flex items-center">
      <svg
        className="pointer-events-none absolute left-2 w-3.5 h-3.5 text-gray-400"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129"
        />
      </svg>
      <select
        value={current}
        onChange={(e) => handleChange(e.target.value)}
        className="appearance-none bg-transparent text-sm text-gray-600 hover:text-gray-900 cursor-pointer border border-gray-200 rounded-md pl-7 pr-6 py-1 focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary)]/20 focus:border-[var(--brand-primary)]"
      >
        {locales.map((locale) => (
          <option key={locale} value={locale}>
            {displayName(locale)}
          </option>
        ))}
      </select>
      <svg
        className="pointer-events-none absolute right-1.5 w-3 h-3 text-gray-400"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
      </svg>
    </div>
  );
};
