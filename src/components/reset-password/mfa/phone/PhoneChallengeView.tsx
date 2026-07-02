import React, { useState } from "react";
import { ErrorMessageNew } from "../../../ErrorMessageNew";
import { ScreenLayout } from "../../../ScreenLayout";
import GreenButton from "../../../GreenButton";
import { type ContinueOptions } from '@auth0/auth0-acul-js/mfa-phone-challenge';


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
  const handleContinue = async (type: ContinueOptions['type']) => {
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
      <h2 className="text-3xl font-bold mb-6">{phoneChallengeManager.screen.texts?.title ?? 'Verify your identity'}</h2>
      <ErrorMessageNew title="An error occurred" errors={phoneChallengeManager.transaction.errors} />
      <p className="text-gray-600 mb-6">
        {phoneChallengeManager.screen.texts?.description ?? 'You will receive a voice call or sms the number'}{" "}
        <b>{phoneChallengeManager.screen.data.phoneNumber}</b>
      </p>
      <p className="text-gray-600 mb-6">{phoneChallengeManager.screen.texts?.enterCodeText ?? 'Enter the OTP quoted on the voice call'}</p>
      {phoneChallengeManager.user.enrolledPhoneNumbers &&
        phoneChallengeManager.user.enrolledPhoneNumbers.length > 1 && (
          <div>
            <button
              type="button"
              onClick={handlePickPhone}
              disabled={isLoading}
              className="text-[#00798E] text-sm font-semibold hover:underline disabled:opacity-50"
            >
              {phoneChallengeManager.screen.texts?.pickPhoneLinkText ?? 'Use a different phone number'}
            </button>
          </div>
        )}

        <GreenButton
          onClick={() => handleContinue('voice')}
          disabled={isLoading}
        >
          {phoneChallengeManager.screen.texts?.voiceButtonText ?? 'Receive code via a Voice call'}
        </GreenButton>

      <GreenButton
        onClick={() => handleContinue('sms')}
        disabled={isLoading}
      >
        {phoneChallengeManager.screen.texts?.smsButtonText ?? 'Receive code via SMS'}
      </GreenButton>

      <div className="text-center">
        <button
          type="button"
          onClick={handleTryAnotherMethod}
          disabled={isLoading}
          className="text-[#00798E] text-sm font-semibold hover:underline disabled:opacity-50"
        >
          {phoneChallengeManager.screen.texts?.tryAnotherMethodText ?? 'Try another method'}
        </button>
      </div>
    </ScreenLayout>
  );
};
