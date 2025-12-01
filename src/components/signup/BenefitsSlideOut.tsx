// components/BenefitsSlideOut.tsx
import React from 'react';
import GreenButton from '../GreenButton'; // Assuming you have this from previous steps

type BenefitsSlideOutProps = {
  isOpen: boolean;
  onClose: () => void;
};

export const BenefitsSlideOut: React.FC<BenefitsSlideOutProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const benefits = [
    {
      title: "Rewards from Premier Inn",
      desc: "Collect points. Choose your rewards. Simple.",
      icon: (
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M13 3L7 10H12L11 21L17 14H12L13 3Z" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )
    },
    {
      title: "Member discounts",
      desc: "Find new favourites at member prices.",
      icon: (
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M7 7H7.01M7 17H7.01M17 7H17.01M17 17H17.01M19 4H5C4.44772 4 4 4.44772 4 5V19C4 19.5523 4.44772 20 5 20H19C19.5523 20 20 19.5523 20 19V5C20 4.44772 19.5523 4 19 4Z" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M16 8L8 16" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )
    },
    {
      title: "Free hot drink",
      desc: "A hot cup of tea or filtered coffee is on the house on weekdays.",
      icon: (
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M18 8H19C20.1046 8 21 8.89543 21 10C21 11.1046 20.1046 12 19 12H18V8Z" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M2 8H18V14C18 16.2091 16.2091 18 14 18H6C3.79086 18 2 16.2091 2 14V8Z" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M6 1V4" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M10 1V4" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M14 1V4" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )
    },
    {
      title: "Events and workshops",
      desc: "Laughter and learning with our workshops and events.",
      icon: (
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="3" y="4" width="18" height="18" rx="2" strokeLinecap="round" strokeLinejoin="round"/>
          <line x1="16" y1="2" x2="16" y2="6" strokeLinecap="round" strokeLinejoin="round"/>
          <line x1="8" y1="2" x2="8" y2="6" strokeLinecap="round" strokeLinejoin="round"/>
          <line x1="3" y1="10" x2="21" y2="10" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )
    },
    {
      title: "Just-in-case protection",
      desc: "We'll cover you until it's home and assembled, with just-in-case protection.",
      icon: (
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 22C12 22 20 18 20 12V5L12 2L4 5V12C4 18 12 22 12 22Z" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M9 12L11 14L15 10" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )
    },
    {
      title: "Give-back-projects",
      desc: "Helping out with give-back projects.",
      icon: (
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35Z" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M12 6V12" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M8 10H16" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Dimmed Overlay */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-[1px] transition-opacity"
        onClick={onClose}
      />

      {/* Slide-out Panel */}
      <div className="relative w-full max-w-[480px] bg-white h-full shadow-2xl overflow-y-auto animate-slide-in-right flex flex-col">

        {/* Header with Close Button */}
        <div className="flex justify-end p-6 pb-2">
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors border border-black"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="px-8 md:px-12 pb-8 flex-grow">
          <h2 className="text-2xl font-bold mb-4 text-black">Enjoy rewards and instant benefits</h2>
          <p className="text-sm text-[#484848] mb-8 leading-relaxed">
            Create an account for free today to enjoy rewards and instant benefits. Some save you money, others save you time. Take a peek below!
          </p>

          <div className="space-y-6">
            {benefits.map((item, index) => (
              <div key={index} className="flex items-start gap-4">
                <div className="mt-1 flex-shrink-0 text-[#111]">
                  {item.icon}
                </div>
                <div>
                  <h3 className="font-bold text-sm text-black">{item.title}</h3>
                  <p className="text-sm text-[#484848]">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Button */}
        <div className="p-8 md:p-12 border-t border-gray-100 mt-auto">
          <GreenButton onClick={onClose} type="button">
            Read more
          </GreenButton>
        </div>
      </div>
    </div>
  );
};