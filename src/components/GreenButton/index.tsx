import React from 'react';

interface GreenButtonProps {
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  disabled?: boolean;
  children?: React.ReactNode;
  type?: 'button' | 'submit' | 'reset';
}

const GreenButton: React.FC<GreenButtonProps> = ({
  onClick,
  disabled = false,
  children = 'Continue',
  type = 'button',
}) => (
  <button
    type={type}
    onClick={onClick}
    disabled={disabled}
    className="w-full h-10 px-4 rounded-md text-sm font-semibold transition-colors flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
    style={{
      backgroundColor: disabled ? undefined : 'var(--brand-primary)',
      color: 'var(--brand-primary-fg)',
      ...(disabled ? { backgroundColor: '#9CA3AF' } : {}),
    }}
    onMouseEnter={e => {
      if (!disabled) (e.currentTarget as HTMLButtonElement).style.backgroundColor = 'var(--brand-primary-hover)';
    }}
    onMouseLeave={e => {
      if (!disabled) (e.currentTarget as HTMLButtonElement).style.backgroundColor = 'var(--brand-primary)';
    }}
  >
    {children}
  </button>
);

export default GreenButton;
