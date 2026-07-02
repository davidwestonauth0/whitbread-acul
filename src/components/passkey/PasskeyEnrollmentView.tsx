import React from "react";
import { ErrorMessageNew } from "../ErrorMessageNew";
import WhiteButton from "../WhiteButton";
import GreenButton from "../GreenButton";
import PasskeyGuide from "./PasskeyGuide";
import { ScreenLayout } from "../ScreenLayout";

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
    <ScreenLayout>
      {/* 1. Instruction Text */}
      <p className="block font-bold mb-6 text-[0.95rem] text-[#484848]">
        {passkeyEnrollmentManager.screen.texts?.description ?? 'Create a Passkey to make it even easier to login next time'}
      </p>

      <PasskeyGuide />

      {passkeyEnrollmentManager.transaction.hasErrors && (
        <ErrorMessageNew
          title="An error occurred"
          errors={passkeyEnrollmentManager.transaction.errors}
        />
      )}
      <div className="mt-4 space-y-2"></div>
      <GreenButton onClick={handleContinue}>
        {passkeyEnrollmentManager.screen.texts?.buttonText ?? 'Enrol Passkey'}
      </GreenButton>
      <div className="mt-4 space-y-2"></div>
      <WhiteButton onClick={handleAbort}>
        {passkeyEnrollmentManager.screen.texts?.skipText ?? 'Skip'}
      </WhiteButton>
    </ScreenLayout>
  );
};
