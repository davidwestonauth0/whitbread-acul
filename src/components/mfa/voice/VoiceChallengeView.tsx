// components/LoginView.tsx
import React, { useRef, useState } from "react";
import { ErrorMessageNew } from "../../ErrorMessageNew";
import { ScreenLayout } from "../../ScreenLayout";
import Loader from "../../Loader";
import OtpInput from "react-otp-input";
import GreenButton from "../../GreenButton"; // Assuming you have this

type VoiceChallengeViewProps = {
  voiceChallengeManager: any; // Replace 'any' with proper type from your auth0-acul-js library
};

export const VoiceChallengeView: React.FC<VoiceChallengeViewProps> = ({
  voiceChallengeManager,
}) => {
  const rememberDeviceRef = useRef<HTMLInputElement>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [otp, setOtp] = useState("");
  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ): Promise<void> => {
    e.preventDefault();
    setIsLoading(true);
    const rememberDevice = rememberDeviceRef.current?.checked ?? false;

    try {
      await voiceChallengeManager.continue({ otp, rememberDevice });
    } catch (err) {
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Handles the resend code action
   */
  const handleResendCode = async (): Promise<void> => {
    setIsLoading(true);

    try {
      await voiceChallengeManager.resendCode();
      // Could set a success message here if needed
    } catch (err) {
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Handles switching to SMS verification
   */
  const handleSwitchToSms = async (): Promise<void> => {
    setIsLoading(true);
    try {
      await voiceChallengeManager.switchToSms();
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
      await voiceChallengeManager.pickPhone();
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
      await voiceChallengeManager.tryAnotherMethod();
    } catch (err) {
      setIsLoading(false);
    }
  };

  return (
    <ScreenLayout>
      <h2 className="text-xl text-center font-bold mb-6">
        {voiceChallengeManager.screen.texts.title}
      </h2>
      <ErrorMessageNew title="An error occurred" errors={voiceChallengeManager.transaction.errors} />
      {isLoading && (
        <div className="flex-grow flex items-center justify-center">
          <Loader />
        </div>
      )}
      <p>{voiceChallengeManager.screen.texts.description}</p>
      <div className="mt-4 space-y-2"></div>
      <p>{voiceChallengeManager.screen.texts?.enterOtpText ?? 'Enter the OTP quoted on the voice call'}</p>
      <div className="mt-4 space-y-2"></div>
      {voiceChallengeManager.user.enrolledPhoneNumbers &&
        voiceChallengeManager.user.enrolledPhoneNumbers.length > 1 && (
          <div>
            <a
              onClick={handlePickPhone}
              style={isLoading ? { pointerEvents: "none" } : {}}
              className="text-nextBlack hover:underline"
              href="#"
            >
              {voiceChallengeManager.screen.texts?.pickPhoneText ?? 'Use a different phone number'}
            </a>
          </div>
        )}
      <div className="mt-4 space-y-2"></div>
      <form onSubmit={handleSubmit}>
            <div className="mt-4 space-y-2"></div>
          <div className="mb-4">
            <OtpInput
              value={otp}
              inputStyle="inputStyle"
              inputType="number"
              onChange={setOtp}
              numInputs={6}
              renderSeparator={<span></span>}
              renderInput={(props) => <input {...props} />}
            />
            <div className="mt-4 space-y-2"></div>
          </div>
        {voiceChallengeManager.screen.data.showRememberDevice && (
          <div className="mb-4">
            <label
              htmlFor="rememberDevice"
              className="flex items-center gap-2 text-sm font-medium text-gray-700"
            >
              <input
                id="rememberDevice"
                name="rememberDevice"
                type="checkbox"
                ref={rememberDeviceRef}
                disabled={isLoading}
                className="h-4 w-4 text-black-600 focus:ring-black-500 border-gray-300 rounded"
              />
              {voiceChallengeManager.screen.texts.rememberMeText}
            </label>
          </div>
        )}

        <GreenButton
          type="submit"
          disabled={isLoading}
        >
          {voiceChallengeManager.screen.texts.buttonText}
        </GreenButton>
      </form>
      <div className="mt-4 space-y-2"></div>
      <div>
        <a
          onClick={handleResendCode}
          style={isLoading ? { pointerEvents: "none" } : {}}
            className="text-nextBlack text-sm font-bold text-left hover:underline"
          href="#"
        >
          {voiceChallengeManager.screen.texts?.resendActionText ?? 'Resend code'}
        </a>
      </div>
      <div className="mt-4 space-y-2"></div>
      {voiceChallengeManager.screen.data.showLinkSms && (
        <div>
          <a
            onClick={handleSwitchToSms}
            style={isLoading ? { pointerEvents: "none" } : {}}
            className="text-nextBlack text-sm font-bold text-left hover:underline"
            href="#"
          >
            {voiceChallengeManager.screen.texts?.switchToSmsText ?? 'Send a text message instead'}
          </a>
        </div>
      )}

      <div className="mt-4 space-y-2"></div>
      <div>
        <a
          onClick={handleTryAnotherMethod}
          style={isLoading ? { pointerEvents: "none" } : {}}
            className="text-nextBlack text-sm font-bold text-left hover:underline"
          href="#"
        >
          {voiceChallengeManager.screen.texts.pickAuthenticatorText}
        </a>
      </div>
    </ScreenLayout>
  );
};
