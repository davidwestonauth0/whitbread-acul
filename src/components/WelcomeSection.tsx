// components/WelcomeSection.tsx
import React from 'react';
import { Clock, Calendar, Key } from 'lucide-react';

interface BenefitCardProps {
  icon: React.ElementType; // Type for a component (like the icons)
  title: string;
  children: React.ReactNode; // Type for any valid React child
}


/**
 * A single "benefit" card that shows an icon, title, and description.
 * Now in a horizontal layout and typed for TSX.
 */
const BenefitCard: React.FC<BenefitCardProps> = ({ icon: Icon, title, children }) => (
  <div className="flex flex-row items-start text-left p-4 gap-5">
    {/* Use a brighter, secondary purple for the icon background for contrast */}
    <div className="flex-shrink-0 p-3 bg-[#6a1a9a] rounded-full">
      <Icon className="w-6 h-6 text-white" />
    </div>
    <div>
      <h3 className="text-xl font-semibold text-white mb-1">{title}</h3>
      <p className="text-purple-200">{children}</p>
    </div>
  </div>
);

/**
 * The main promotional component.
 * This component takes no props, so React.FC is sufficient.
 */
const CreateAccountPromo: React.FC = () => {
  return (
    // Use the specific Premier Inn brand purple: #400069
    <div className="w-full max-w-5xl mx-auto bg-[#400069] rounded-2xl shadow-2xl p-8 md:p-12 my-8">
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Create a free account
        </h2>
        <p className="text-lg text-purple-200 max-w-2xl mx-auto">
          Get access to exclusive prices, manage your bookings with ease, and enjoy a faster checkout experience.
        </p>
      </div>

      {/* Benefits Stack */}
      <div className="flex flex-col gap-4 mb-10 max-w-2xl mx-auto">
        <BenefitCard icon={Clock} title="Faster Bookings">
          Save your details and preferences to book your next stay in just a few clicks.
        </BenefitCard>

        <BenefitCard icon={Calendar} title="Manage Your Stays">
          View all your upcoming and past bookings in one simple, easy-to-access dashboard.
        </BenefitCard>

        <BenefitCard icon={Key} title="Unlock Member Deals">
          Sign up to get member-only prices and be the first to know about our special offers.
        </BenefitCard>
      </div>

    </div>
  );
};


export const WelcomeSection: React.FC = () => (
  <div className="hidden md:flex md:w-1/2 bg-nextBlackBackground text-white flex-col justify-between relative">
    {/* Back button */}
    <div className="absolute top-4 left-4 flex items-center">
      <a href="https://hotelzero.westondemos.co.uk/" className="text-white hover:text-gray-300 mr-4">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
      </a>
    </div>

    {/* Welcome text - added mt-[30vh] to move it down */}
    <div className="p-12 left-40 mt-[30vh]">
    <CreateAccountPromo />
    </div>


  </div>
);