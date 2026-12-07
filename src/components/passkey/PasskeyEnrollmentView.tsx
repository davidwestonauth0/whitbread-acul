import React from "react";
import { ErrorMessageNew } from "../ErrorMessageNew";
import WhiteButton from "../WhiteButton";
import GreenButton from "../GreenButton";
import PasskeyGuide from "./PasskeyGuide";
import { ScreenLayout } from "../ScreenLayout";

type PasskeyEnrollmentViewProps = {
  passkeyEnrollmentManager: any;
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
        {passkeyEnrollmentManager.screen.texts?.description ??
          "Create a Passkey to make it even easier to login next time"}
      </p>

      <PasskeyGuide />

      {passkeyEnrollmentManager.transaction.hasErrors && (
        <div className="mt-4">
          <ErrorMessageNew
            title="An error occurred"
            errors={passkeyEnrollmentManager.transaction.errors}
          />
        </div>
      )}

      <div className="mt-6 flex flex-col gap-3">
        <GreenButton onClick={handleContinue}>
          {passkeyEnrollmentManager.screen.texts?.buttonText ?? "Enrol Passkey"}
        </GreenButton>
        <WhiteButton onClick={handleAbort}>
          {passkeyEnrollmentManager.screen.texts?.skipText ?? "Skip"}
        </WhiteButton>
      </div>
    </ScreenLayout>
  );
};
