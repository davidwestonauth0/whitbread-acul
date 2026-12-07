import React, { useRef } from "react";
import { ErrorMessageNew } from "../ErrorMessageNew";
import { ScreenLayout } from "../ScreenLayout";
import GreenButton from "../GreenButton";
import WhiteButton from "../WhiteButton";

type PasskeyEnrollmentLocalViewProps = {
  passkeyEnrollmentLocalManager: any;
};

export const PasskeyEnrollmentLocalView: React.FC<PasskeyEnrollmentLocalViewProps> = ({
  passkeyEnrollmentLocalManager,
}) => {
  const doNotShowAgainRef = useRef<HTMLInputElement>(null);

  const handleContinue = () => {
    passkeyEnrollmentLocalManager.continuePasskeyEnrollment();
  };

  const handleAbort = () => {
    const doNotShowAgain = doNotShowAgainRef.current?.checked ?? false;
    passkeyEnrollmentLocalManager.abortPasskeyEnrollment({ doNotShowAgain });
  };

  return (
    <ScreenLayout>
      <h2 className="text-3xl font-bold mb-3">
        {passkeyEnrollmentLocalManager.screen.texts?.title ?? "Enroll Passkey"}
      </h2>

      {passkeyEnrollmentLocalManager.screen.texts?.description && (
        <p className="block font-bold mb-6 text-[0.95rem] text-[#484848]">
          {passkeyEnrollmentLocalManager.screen.texts.description}
        </p>
      )}

      {passkeyEnrollmentLocalManager.transaction.hasErrors && (
        <div className="mb-4">
          <ErrorMessageNew
            title="An error occurred"
            errors={passkeyEnrollmentLocalManager.transaction.errors}
          />
        </div>
      )}

      <div className="mt-6 flex flex-col gap-4">
        <GreenButton type="button" onClick={handleContinue}>
          {passkeyEnrollmentLocalManager.screen.texts?.buttonText ?? "Continue"}
        </GreenButton>

        <label
          htmlFor="doNotShowAgain"
          className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer"
        >
          <input
            id="doNotShowAgain"
            name="doNotShowAgain"
            type="checkbox"
            ref={doNotShowAgainRef}
            className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
          />
          {passkeyEnrollmentLocalManager.screen.texts?.doNotShowAgainText ??
            "Do not prompt for this device again"}
        </label>

        <WhiteButton type="button" onClick={handleAbort}>
          {passkeyEnrollmentLocalManager.screen.texts?.cancelActionText ?? "Cancel"}
        </WhiteButton>
      </div>
    </ScreenLayout>
  );
};
