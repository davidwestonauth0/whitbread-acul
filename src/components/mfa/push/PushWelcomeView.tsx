import React from "react";
import { ErrorMessageNew } from "../../ErrorMessageNew";
import { ScreenLayout } from "../../ScreenLayout";
import GreenButton from "../../GreenButton";

type PushWelcomeViewProps = {
  pushWelcomeManager: any; // Replace 'any' with proper type from your auth0-acul-js library
};

export const PushWelcomeView: React.FC<PushWelcomeViewProps> = ({
  pushWelcomeManager,
}) => {
  const handleTryAnotherMethod = async () => {
    await pushWelcomeManager.pickAuthenticator();
  };

  const handleContinue = async () => {
    await pushWelcomeManager.enroll();
  };

  return (
    <ScreenLayout>
      <h2 className="text-2xl font-bold text-gray-900 mb-2">
        {pushWelcomeManager.screen.texts?.title ?? 'Secure your account'}
      </h2>
      <p className="text-gray-600 mb-6">{pushWelcomeManager.screen.texts?.description ?? 'Set up push notifications to verify your identity.'}</p>
      <ErrorMessageNew title="An error occurred" errors={pushWelcomeManager.transaction.errors} />
      <GreenButton
        type="submit"
        onClick={() => handleContinue()}
      >
        {pushWelcomeManager.screen.texts?.buttonText ?? 'Continue'}
      </GreenButton>

      <div className="text-center">
        <button
          type="button"
          onClick={handleTryAnotherMethod}
          className="text-[#00798E] text-sm font-semibold hover:underline disabled:opacity-50"
        >
          {pushWelcomeManager.screen.texts?.pickAuthenticatorText ?? 'Try another method'}
        </button>
      </div>
    </ScreenLayout>
  );
};
