import React from 'react';

interface WhiteButtonProps {
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  disabled?: boolean;
  children?: React.ReactNode;
  type?: 'button' | 'submit' | 'reset';
}

const WhiteButton: React.FC<WhiteButtonProps> = ({
  onClick,
  disabled = false,
  children = 'Back',
  type = 'button',
}) => (
  <button
    type={type}
    onClick={onClick}
    disabled={disabled}
    className="w-full h-10 px-4 rounded-md text-sm font-semibold border transition-colors flex items-center justify-center bg-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
    style={{
      borderColor: disabled ? '#D1D5DB' : 'var(--brand-primary)',
      color: disabled ? '#9CA3AF' : 'var(--brand-primary)',
    }}
  >
    {children}
  </button>
);

export default WhiteButton;
