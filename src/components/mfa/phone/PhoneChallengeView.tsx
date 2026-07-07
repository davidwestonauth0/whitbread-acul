import React, { useState } from "react";
import { ErrorMessageNew } from "../../ErrorMessageNew";
import { type ContinueOptions } from "@auth0/auth0-acul-js/mfa-phone-challenge";
import Loader from "../../Loader";
import GreenButton from "../../GreenButton"; // Assuming you have this
import { ScreenLayout } from "../../ScreenLayout";

type PhoneChallengeViewProps = {
  manager: any;
};

export const PhoneChallengeView: React.FC<PhoneChallengeViewProps> = ({
  manager,
}) => {
  const [isLoading, setIsLoading] = useState<boolean>(false);

  /**
   * Handles navigating to pick a different phone number
   */
  const handleContinue = async (type: ContinueOptions["type"]) => {
    setIsLoading(true);
    try {
      await manager.continue({ type });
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
      await manager.pickPhone();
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
      await manager.tryAnotherMethod();
    } catch (err) {
      setIsLoading(false);
    }
  };

  return (
    <ScreenLayout>
      <h2 className="text-2xl font-bold text-gray-900 mb-2">
        {manager.screen.texts?.title ?? 'Verify Your Identity'}
      </h2>
      <p className="text-gray-600 mb-6">{manager.screen.texts?.description ?? 'Choose how to receive your verification code'} <b>{manager.screen.data.phoneNumber}</b></p>
      {isLoading && (
        <div className="flex-grow flex items-center justify-center">
          <Loader />
        </div>
      )}
      <ErrorMessageNew title={manager.screen.texts?.errorTitle ?? 'Could not verify you'} errors={manager.transaction.errors} />
      {manager.user.enrolledPhoneNumbers &&
        manager.user.enrolledPhoneNumbers.length > 1 && (
          <div>
            <button
              type="button"
              onClick={handlePickPhone}
              disabled={isLoading}
              className="text-[#00798E] text-sm font-semibold hover:underline disabled:opacity-50"
            >
              {manager.screen.texts?.pickPhoneText ?? 'Use a different phone number'}
            </button>
          </div>
        )}

      <GreenButton
        onClick={() => handleContinue("voice")}
        disabled={isLoading}
      >
        {manager.screen.texts?.voiceCallText ?? 'Receive code via a Voice call'}
      </GreenButton>

      <GreenButton
        onClick={() => handleContinue("sms")}
        disabled={isLoading}
      >
        {manager.screen.texts?.smsText ?? 'Receive code via SMS'}
      </GreenButton>

      <div>
        <button
          type="button"
          onClick={handleTryAnotherMethod}
          disabled={isLoading}
          className="text-[#00798E] text-sm font-semibold hover:underline disabled:opacity-50"
        >
          {manager.screen.texts?.pickAuthenticatorText ?? 'Try another method'}
        </button>
      </div>
    </ScreenLayout>
  );
};
