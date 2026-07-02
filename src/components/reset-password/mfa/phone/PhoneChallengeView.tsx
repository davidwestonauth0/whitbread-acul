// components/LoginView.tsx
import React, { useState } from "react";
import { ErrorMessageNew } from "../../../ErrorMessageNew";
import { ScreenLayout } from "../../../ScreenLayout";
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
      <p>
        {phoneChallengeManager.screen.texts?.description ?? 'You will receive a voice call or sms the number'}{" "}
        <b>{phoneChallengeManager.screen.data.phoneNumber}</b>
      </p>
      <div className="mt-4 space-y-2"></div>
      <p>{phoneChallengeManager.screen.texts?.enterCodeText ?? 'Enter the OTP quoted on the voice call'}</p>
      <div className="mt-4 space-y-2"></div>
      {phoneChallengeManager.user.enrolledPhoneNumbers &&
        phoneChallengeManager.user.enrolledPhoneNumbers.length > 1 && (
          <div>
            <a
              onClick={handlePickPhone}
              style={isLoading ? {pointerEvents: 'none'}: {}}
              className="text-nextBlack hover:underline"
              href="#"
            >
              {phoneChallengeManager.screen.texts?.pickPhoneLinkText ?? 'Use a different phone number'}
            </a>
          </div>
        )}
      <div className="mt-4 space-y-2"></div>


        <button
          onClick={() => handleContinue('voice')}
          disabled={isLoading}
          className="w-full bg-nextBlack text-white py-2 px-4 rounded-md hover:bg-blue-700 transition duration-300"
        >
          {phoneChallengeManager.screen.texts?.voiceButtonText ?? 'Receive code via a Voice call'}
        </button>
        <div className="mt-4 space-y-2"></div>

      <button
        onClick={() => handleContinue('sms')}
        disabled={isLoading}
        className="w-full bg-nextBlack text-white py-2 px-4 rounded-md hover:bg-blue-700 transition duration-300"
      >
        {phoneChallengeManager.screen.texts?.smsButtonText ?? 'Receive code via SMS'}
      </button>
      <div className="mt-4 space-y-2"></div>



      <div className="mt-4 space-y-2"></div>
      <div className="text-center">
        <a
          onClick={handleTryAnotherMethod}
          style={isLoading ? {pointerEvents: 'none'}: {}}
          className="text-nextBlack hover:underline"
          href="#"
        >
          {phoneChallengeManager.screen.texts?.tryAnotherMethodText ?? 'Try another method'}
        </a>
      </div>
      <div className="border-t border-gray-300 my-4" />
    </ScreenLayout>
  );
};
