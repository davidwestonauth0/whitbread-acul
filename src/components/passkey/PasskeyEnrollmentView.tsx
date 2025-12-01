import React from "react";
import { ErrorMessageNew } from "../ErrorMessageNew";
import { WelcomeSection } from "../WelcomeSection";
import BlackButton from "../BlackButton";
import WhiteButton from "../WhiteButton";
import GreenButton from "../GreenButton";
import PasskeyGuide from "./PasskeyGuide";

type PasskeyEnrollmentViewProps = {
  passkeyEnrollmentManager: any; // Replace 'any' with proper type from your auth0-acul-js library
};

export const PasskeyEnrollmentView: React.FC<PasskeyEnrollmentViewProps> = ({
  passkeyEnrollmentManager,
}) => {
  const handleContinue = () => {
    passkeyEnrollmentManager.continuePasskeyEnrollment();
  };

  const handleAbort = () => {
    passkeyEnrollmentManager.abortPasskeyEnrollment();
  };

  return (
    <div>
      <div className="flex flex-col md:flex-row min-h-screen">
        {/* Left Panel: 40% Width */}
        <WelcomeSection
          yellowHeaderText="Create a Passkey"
          whiteHeaderText="to secure your IKEA account."
        />

        {/* Right Panel: 60% Width */}
        <div className="w-full md:w-3/5 flex flex-col justify-center bg-white">

          {/* Content Container */}
          <div className="w-full max-w-[590px] px-8 md:px-0 md:pl-24">

            {/* 1. Instruction Text */}
            <p className="block font-bold mb-6 text-[0.95rem] text-[#484848]">
              Create a Passkey to make it even easier to login next time
            </p>

                    <PasskeyGuide

                    />

            {passkeyEnrollmentManager.transaction.hasErrors && (
                  <ErrorMessageNew
                    title="Error with passkey"
                    errors={passkeyEnrollmentManager.transaction.errors}
                  />
                )}
            <div className="mt-4 space-y-2"></div>
              <BlackButton
                onClick={handleContinue}
              >
                Enrol Passkey
              </BlackButton>
              <div className="mt-4 space-y-2"></div>
              <WhiteButton
                onClick={handleAbort}
              >
                Skip
              </WhiteButton>

          </div>
        </div>
      </div>
    </div>
  );
};
