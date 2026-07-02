import React, { useState } from "react";
import { ErrorMessageNew } from "../../ErrorMessageNew";
import { type ContinueOptions } from "@auth0/auth0-acul-js/mfa-phone-challenge";
import Loader from "../../Loader";
import GreenButton from "../../GreenButton"; // Assuming you have this
import { ScreenLayout } from "../../ScreenLayout";

type PhoneChallengeViewProps = {
  phoneChallengeManager: any; // Replace 'any' with proper type from your auth0-acul-js library
};

export const PhoneChallengeView: React.FC<PhoneChallengeViewProps> = ({
  phoneChallengeManager,
}) => {
  const [isLoading, setIsLoading] = useState<boolean>(false);

  /**
   * Handles navigating to pick a different phone number
   */
  const handleContinue = async (type: ContinueOptions["type"]) => {
    setIsLoading(true);
    try {
      await phoneChallengeManager.continue({ type });
    } catch (err) {
      setIsLoading(false);
    }
  };

  /**
   * Handles navigating to pick a different phone number
   */
  const handlePickPhone = async (): Promise<void> => {
    setIsLoading(true);
    try {
      await phoneChallengeManager.pickPhone();
    } catch (err) {
      setIsLoading(false);
    }
  };

  /**
   * Handles navigating to try another MFA method
   */
  const handleTryAnotherMethod = async (): Promise<void> => {
    setIsLoading(true);
    try {
      await phoneChallengeManager.tryAnotherMethod();
    } catch (err) {
      setIsLoading(false);
    }
  };

  return (
    <ScreenLayout>
      <h2 className="text-2xl font-bold text-gray-900 mb-2">
        {phoneChallengeManager.screen.texts?.title ?? 'Verify Your Identity'}
      </h2>
      <p className="text-gray-600 mb-6">{phoneChallengeManager.screen.texts?.description ?? 'Choose how to receive your verification code'} <b>{phoneChallengeManager.screen.data.phoneNumber}</b></p>
      {isLoading && (
        <div className="flex-grow flex items-center justify-center">
          <Loader />
        </div>
      )}
      <ErrorMessageNew title={phoneChallengeManager.screen.texts?.errorTitle ?? 'Could not verify you'} errors={phoneChallengeManager.transaction.errors} />
      {phoneChallengeManager.user.enrolledPhoneNumbers &&
        phoneChallengeManager.user.enrolledPhoneNumbers.length > 1 && (
          <div>
            <button
              type="button"
              onClick={handlePickPhone}
              disabled={isLoading}
              className="text-[#00798E] text-sm font-semibold hover:underline disabled:opacity-50"
            >
              {phoneChallengeManager.screen.texts?.pickPhoneText ?? 'Use a different phone number'}
            </button>
          </div>
        )}

      <GreenButton
        onClick={() => handleContinue("voice")}
        disabled={isLoading}
      >
        {phoneChallengeManager.screen.texts?.voiceCallText ?? 'Receive code via a Voice call'}
      </GreenButton>

      <GreenButton
        onClick={() => handleContinue("sms")}
        disabled={isLoading}
      >
        {phoneChallengeManager.screen.texts?.smsText ?? 'Receive code via SMS'}
      </GreenButton>

      <div>
        <button
          type="button"
          onClick={handleTryAnotherMethod}
          disabled={isLoading}
          className="text-[#00798E] text-sm font-semibold hover:underline disabled:opacity-50"
        >
          {phoneChallengeManager.screen.texts?.pickAuthenticatorText ?? 'Try another method'}
        </button>
      </div>
    </ScreenLayout>
  );
};
