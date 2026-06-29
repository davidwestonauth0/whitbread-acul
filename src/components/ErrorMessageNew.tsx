import React from 'react';

type ErrorMessageProps = {
  title?: string;
  errors?: Array<{ message: string }>;
};

export const ErrorMessageNew: React.FC<ErrorMessageProps> = ({ title, errors }) => {
  if (!errors || errors.length === 0) return null;

  return (
    <div
      className="mb-5 rounded-md border border-red-200 bg-red-50 p-3.5 flex items-start gap-3 text-sm"
      role="alert"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
        strokeWidth="2" stroke="currentColor"
        className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5"
      >
        <path strokeLinecap="round" strokeLinejoin="round"
          d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
      </svg>
      <div className="flex-1 min-w-0">
        {title && <p className="font-semibold text-red-700 mb-0.5">{title}</p>}
        <div className="text-red-600 space-y-0.5">
          {errors.map((error, i) => (
            <p key={i}>{error.message}</p>
          ))}
        </div>
      </div>
    </div>
  );
};
