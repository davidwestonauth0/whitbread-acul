// components/LoginView.tsx
import React, { useEffect } from "react";
import { WelcomeSection } from '../WelcomeSection';
import GreenButton from '../GreenButton';
import WhiteButton from '../WhiteButton';
import { ErrorMessageNew } from "../ErrorMessageNew";
import TopBanner from "../TopBanner";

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
    <div>
      <TopBanner />
      <div className="flex min-h-screen bg-white-100">
        <WelcomeSection />

        <div className="w-full md:w-1/2 flex flex-col p-8">
          <div className="flex-grow flex justify-center">
            <div className="w-full max-w-md">
              <div className="flex items-center">
                <a
                  href="https://hotelzero.westondemos.co.uk/"
                  className="text-black mr-4"
                >
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M10 19l-7-7m0 0l7-7m-7 7h18"
                    />
                  </svg>
                </a>
              </div>
              <h2 className="text-1xl text-center font-bold mb-6">
                How would you like to login?
              </h2>
              <ErrorMessageNew title="Can't login you in" errors={orgPickerManager.transaction.errors} />
            <p>Select the business account to login with</p>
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
                          Or
                        </span>
                      </div>
                    </div>

                          <div className="mt-4 space-y-2">
                              <WhiteButton
                              onClick={handleSkip}
                                >
                                Continue with Personal Account
                              </WhiteButton>
                          </div>
                         <div className="mt-4 space-y-2"></div>
          </div>
        </div>
      </div>
    </div>
    </div>
  );
};