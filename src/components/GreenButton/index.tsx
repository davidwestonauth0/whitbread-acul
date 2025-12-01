import React from 'react';

// Define the interface for the component props
interface GreenButtonProps {
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  disabled?: boolean;
  children?: React.ReactNode;
  type?: 'button' | 'submit' | 'reset';
}

const GreenButton: React.FC<GreenButtonProps> = ({
  onClick,
  disabled = false,
  children = "Search",
  type = "button"
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        rounded-full
        px-10 py-3
        text-xl font-bold text-white
        transition-all duration-200 ease-in-out
        shadow-lg

        /* Base Color */
        bg-[#00798E]

        /* Interactive States */
        ${disabled
          ? 'opacity-50 cursor-not-allowed shadow-none'
          : 'hover:bg-[#005a6a] hover:shadow-inner active:scale-95'
        }
      `}
    >
      {children}
    </button>
  );
};

export default GreenButton;