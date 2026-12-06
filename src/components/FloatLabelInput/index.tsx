import React, { forwardRef } from 'react';

interface FloatLabelInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  id: string;
}

export const FloatLabelInput = forwardRef<HTMLInputElement, FloatLabelInputProps>(
  ({ label, id, disabled, required, className, ...props }, ref) => (
    <div className="relative mb-4 w-full flex-1 min-w-0">
      <input
        {...props}
        id={id}
        ref={ref}
        disabled={disabled}
        placeholder=" "
        className={`
          peer block w-full rounded-md border border-gray-300 bg-white
          px-3 pt-5 pb-2 text-sm text-gray-900
          shadow-xs transition-[color,box-shadow,border-color]
          outline-none
          focus:border-[var(--brand-primary)] focus:ring-[3px] focus:ring-[var(--brand-primary)]/20
          disabled:opacity-50 disabled:bg-gray-50 disabled:cursor-not-allowed
          ${className ?? ''}
        `}
      />
      <label
        htmlFor={id}
        className="pointer-events-none absolute left-3 top-1.5 text-xs font-medium text-gray-500 transition-all duration-200 ease-in-out
          peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm peer-placeholder-shown:text-gray-400
          peer-focus:top-1.5 peer-focus:text-xs peer-focus:font-medium"
        style={{ color: undefined }}
      >
        {label}{required && <span className="ml-0.5 text-red-500">*</span>}
      </label>
    </div>
  )
);
