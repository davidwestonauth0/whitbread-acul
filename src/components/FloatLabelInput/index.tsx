import React, { forwardRef } from 'react';

interface FloatLabelInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  id: string; // ID is required for the label to associate correctly
}

export const FloatLabelInput = forwardRef<HTMLInputElement, FloatLabelInputProps>(
  ({ label, id, disabled, required, className, ...props }, ref) => {

    // The specific teal color from your screenshot approximation
    const activeColorClass = "text-[#2b7b93]";
    const activeBorderClass = "focus:border-[#2b7b93]";

    return (
      <div className="relative mb-4">
        <input
          {...props}
          id={id}
          ref={ref}
          disabled={disabled}
          placeholder=" " // Crucial: Space required for 'peer-placeholder-shown' to work
          className={`
            peer
            block
            w-full
            rounded-md
            border
            border-gray-400
            bg-white
            px-4
            pt-3
            pb-3
            text-base
            text-gray-900
            focus:border-2
            ${activeBorderClass}
            focus:outline-none
            disabled:opacity-50
            ${className || ''}
          `}
        />

        <label
          htmlFor={id}
          className={`
            pointer-events-none
            absolute
            left-3
            bg-white
            px-1
            transition-all
            duration-200
            ease-in-out

            /* Default State (Floating at top) */
            -top-2.5
            text-xs
            ${activeColorClass}

            /* Placeholder Shown State (Sitting inside) */
            peer-placeholder-shown:top-3.5
            peer-placeholder-shown:text-base
            peer-placeholder-shown:text-gray-500

            /* Focus State (Always floating, overrides placeholder shown) */
            peer-focus:-top-2.5
            peer-focus:text-xs
            peer-focus:text-[#2b7b93]
            peer-focus:font-medium
          `}
        >
          {label} {required && <span>*</span>}
        </label>
      </div>
    );
  }
);
