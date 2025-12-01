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
  children = "Search",
  type = "button"
}) => {
  // Purple color from request
  const purpleColor = '#511e62';

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        w-full
        rounded-full
        py-3 px-6
        text-base font-bold
        transition-all duration-200 ease-in-out
        shadow-lg
        flex items-center justify-center
        border-2

        /* Base Colors */
        bg-white

        /* Interactive States */
        ${disabled
          ? 'opacity-50 cursor-not-allowed shadow-none border-gray-400 text-gray-400'
          : 'hover:bg-gray-50 hover:shadow-inner active:scale-[0.98]'
        }
      `}
      style={{
        // Apply dynamic colors only when not disabled
        borderColor: disabled ? undefined : purpleColor,
        color: disabled ? undefined : purpleColor,
      }}
    >
      {children}
    </button>
  );
};

export default WhiteButton;