import React from 'react';

const GreenButton = ({ onClick, disabled = false, children = "Search" }) => {
  return (
    <button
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

        /* Disabled State */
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