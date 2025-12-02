// components/LoginView.tsx
import React from 'react';
import { WelcomeSection } from '../WelcomeSection';
import GreenButton from '../GreenButton';

type OrgPickerViewProps = {
  orgPickerManager: any; // Replace 'any' with proper type from your auth0-acul-js library
  onContinue: (organization: string) => void;
};

export const OrgPickerView: React.FC<OrgPickerViewProps> = ({
  orgPickerManager,
  onContinue
}) => {



  return (
    <div className="flex min-h-screen bg-gray-100">
      <WelcomeSection />

      <div className="w-full md:w-1/2 flex flex-col p-8">
        <div className="flex-grow flex items-center justify-center">
          <div className="w-full max-w-md">
            <h2 className="text-3xl font-bold mb-6">How would you like to login?</h2>
            <p>Select the account to login with</p>
            <div className="mt-4 space-y-2"></div>
            <div className="space-y-4">
              {orgPickerManager.user.organizations?.map((org: any) => {
                return (
                  <GreenButton
                    key={org}
                    onClick={() => onContinue(org.organizationId ?? '')}
                  >
                    {org.displayName ?? ''}
                  </GreenButton>
                );
              })}
            </div>
            <div className="border-t border-gray-300 my-4" />
          </div>
        </div>
      </div>
    </div>
  );
};