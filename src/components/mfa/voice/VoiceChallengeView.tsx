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
      <h2 className="text-2xl font-bold text-gray-900 mb-2">
        {voiceChallengeManager.screen.texts.title}
      </h2>
      <ErrorMessageNew title="An error occurred" errors={voiceChallengeManager.transaction.errors} />
      {isLoading && (
        <div className="flex-grow flex items-center justify-center">
          <Loader />
        </div>
      )}
      <p className="text-gray-600 mb-6">{voiceChallengeManager.screen.texts.description}</p>
      <p>{voiceChallengeManager.screen.texts?.enterOtpText ?? 'Enter the OTP quoted on the voice call'}</p>
      {voiceChallengeManager.user.enrolledPhoneNumbers &&
        voiceChallengeManager.user.enrolledPhoneNumbers.length > 1 && (
          <div>
            <button
              type="button"
              onClick={handlePickPhone}
              disabled={isLoading}
              className="text-[#00798E] text-sm font-semibold hover:underline disabled:opacity-50"
            >
              {voiceChallengeManager.screen.texts?.pickPhoneText ?? 'Use a different phone number'}
            </button>
          </div>
        )}
      <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <OtpInput
              value={otp}
              onChange={setOtp}
              numInputs={6}
              inputType="number"
              renderInput={(props) => (
                <input
                  {...props}
                  className="flex-1 min-w-0 h-12 text-center border border-gray-300 rounded-lg text-xl font-semibold focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary)] focus:border-[var(--brand-primary)]"
                />
              )}
              containerStyle={{ display: "flex", gap: "8px" }}
            />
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
          disabled={isLoading || otp.length < 6}
        >
          {voiceChallengeManager.screen.texts.buttonText}
        </GreenButton>
      </form>
      <div>
        <button
          type="button"
          onClick={handleResendCode}
          disabled={isLoading}
          className="text-[#00798E] text-sm font-semibold hover:underline disabled:opacity-50"
        >
          {voiceChallengeManager.screen.texts?.resendActionText ?? 'Resend code'}
        </button>
      </div>
      {voiceChallengeManager.screen.data.showLinkSms && (
        <div>
          <button
            type="button"
            onClick={handleSwitchToSms}
            disabled={isLoading}
            className="text-[#00798E] text-sm font-semibold hover:underline disabled:opacity-50"
          >
            {voiceChallengeManager.screen.texts?.switchToSmsText ?? 'Send a text message instead'}
          </button>
        </div>
      )}

      <div>
        <button
          type="button"
          onClick={handleTryAnotherMethod}
          disabled={isLoading}
          className="text-[#00798E] text-sm font-semibold hover:underline disabled:opacity-50"
        >
          {voiceChallengeManager.screen.texts.pickAuthenticatorText}
        </button>
      </div>
    </ScreenLayout>
  );
};
