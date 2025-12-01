// components/ErrorMessage.tsx
import React from 'react';

type ErrorMessageProps = {
  title?: string;
  errors?: Array<{ message: string }>;
};

export const ErrorMessageNew: React.FC<ErrorMessageProps> = ({ title, errors }) => {
  // Guard: Do not render anything if there are no errors
  if (!errors || errors.length === 0) return null;

  // IKEA Error Red/Pink color
  const errorAccentColor = '#d3135a';

  return (
    <div
      className="mt-6 bg-white shadow-sm p-4 flex items-start text-left animate-fade-in"
      style={{ borderLeft: `6px solid ${errorAccentColor}` }}
      role="alert"
    >
      {/* Icon */}
      <div className="flex-shrink-0 mr-4 pt-0.5">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="2.5"
          stroke="currentColor"
          className="w-6 h-6"
          style={{ color: errorAccentColor }}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636"
          />
        </svg>
      </div>

      {/* Content */}
      <div className="flex-1">
        {/* Title - Reduced size to text-sm */}
        {title && (
          <h3 className="font-bold text-sm text-black mb-1">
            {title}
          </h3>
        )}

        {/* Error Messages */}
        <div className="text-[0.95rem] leading-snug text-[#484848]">
          {errors.map((error, index) => (
            <p key={index} className="block mb-1 last:mb-0">
              {error.message}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
};