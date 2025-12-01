// components/HelpSlideOut.tsx
import React from 'react';

type HelpSlideOutProps = {
  isOpen: boolean;
  onClose: () => void;
  onResend: () => void;
};

export const HelpSlideOut: React.FC<HelpSlideOutProps> = ({ isOpen, onClose, onResend }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Dimmed Overlay */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-[1px] transition-opacity"
        onClick={onClose}
      />

      {/* Slide-out Panel */}
      <div className="relative w-full max-w-[480px] bg-white h-full shadow-2xl p-8 md:p-12 overflow-y-auto animate-slide-in-right">

        {/* Close Button (X) */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 text-gray-800 hover:text-black transition-colors"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>

        {/* Content */}
        <div className="mt-8 text-[#484848]">
          <h2 className="text-2xl font-bold mb-8">Didn't receive a code?</h2>

          <div className="space-y-6">
            <div>
              <h3 className="font-bold text-sm mb-1">Check spam folder</h3>
              <p className="text-sm">Look in your spam or junk email folder.</p>
            </div>

            <div>
              <h3 className="font-bold text-sm mb-1">Confirm email address</h3>
              <p className="text-sm">Check that your email address is correct.</p>
            </div>

            <div>
              <h3 className="font-bold text-sm mb-1">Resend one-time code</h3>
              <p className="text-sm">
                If you haven't received a one-time code, <button onClick={onResend} className="underline hover:text-black font-medium">send another code.</button>
              </p>
            </div>

            <div>
              <h3 className="font-bold text-sm mb-1">Contact Customer Support</h3>
              <p className="text-sm">
                If you are still experiencing issues, please <a href="#" className="underline hover:text-black">contact Customer Support.</a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};