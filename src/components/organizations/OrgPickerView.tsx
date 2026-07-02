// components/LoginView.tsx
import React, { useEffect } from "react";
import GreenButton from '../GreenButton';
import WhiteButton from '../WhiteButton';
import { ErrorMessageNew } from "../ErrorMessageNew";
import { ScreenLayout } from "../ScreenLayout";

type OrgPickerViewProps = {
  orgPickerManager: any; // Replace 'any' with proper type from your auth0-acul-js library
};

export const OrgPickerView: React.FC<OrgPickerViewProps> = ({
  orgPickerManager,
}) => {

      useEffect(() => {
        if (orgPickerManager.untrustedData && orgPickerManager.untrustedData.authorizationParams && orgPickerManager.untrustedData.authorizationParams['ext-skipOrg']) {
            handleSkip();
        }

      }, []);

  const handleContinue = (organization: string) => {
      const mystate=orgPickerManager.transaction.state as string
   orgPickerManager.selectOrganization({organization, state: mystate})
  };

    const handleSkip = () => {
    const mystate=orgPickerManager.transaction.state as string
     orgPickerManager.skipOrganizationSelection({state: mystate})
    };

  return (
    <ScreenLayout>
      <h2 className="text-xl text-center font-bold mb-6">
        {orgPickerManager.screen.texts?.title ?? 'How would you like to login?'}
      </h2>
      <ErrorMessageNew title="Can't login you in" errors={orgPickerManager.transaction.errors} />
      <p>{orgPickerManager.screen.texts?.description ?? 'Select the business account to login with'}</p>
      <div className="mt-4 space-y-2"></div>
      <div className="space-y-4">
        {orgPickerManager.user.organizations?.map((org: any) => {
          return (
            <GreenButton
              key={org}
              onClick={() => handleContinue(org.organizationId ?? '')}
            >
              {org.displayName ?? ''}
            </GreenButton>
          );
        })}
      </div>

      <div className="mt-4 space-y-2"></div>
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-gray-300" />
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-2 bg-white text-gray-500">
            {orgPickerManager.screen.texts?.separatorText ?? 'Or'}
          </span>
        </div>
      </div>

      <div className="mt-4 space-y-2">
        <WhiteButton onClick={handleSkip}>
          {orgPickerManager.screen.texts?.skipActionText ?? 'Continue with Personal Account'}
        </WhiteButton>
      </div>
      <div className="mt-4 space-y-2"></div>
    </ScreenLayout>
  );
};