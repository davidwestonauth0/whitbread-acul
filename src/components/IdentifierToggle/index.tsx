import React from "react";

export interface IdentifierToggleOption {
  value: string;
  label: string;
}

interface IdentifierToggleProps {
  options: IdentifierToggleOption[];
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}

const IdentifierToggle: React.FC<IdentifierToggleProps> = ({
  options,
  value,
  onChange,
  disabled = false,
}) => (
  <div
    role="radiogroup"
    className="mb-4 inline-flex w-full rounded-md border p-1"
    style={{ borderColor: "var(--brand-primary)" }}
  >
    {options.map(option => {
      const isActive = option.value === value;
      return (
        <button
          key={option.value}
          type="button"
          role="radio"
          aria-checked={isActive}
          disabled={disabled}
          onClick={() => !disabled && onChange(option.value)}
          className="flex-1 h-8 px-3 rounded-sm text-sm font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          style={{
            backgroundColor: isActive ? "var(--brand-primary)" : "transparent",
            color: isActive ? "var(--brand-primary-fg)" : "var(--brand-primary)",
          }}
        >
          {option.label}
        </button>
      );
    })}
  </div>
);

export default IdentifierToggle;
