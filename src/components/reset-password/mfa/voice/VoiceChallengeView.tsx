import React, { useRef, useState } from "react";
import { ErrorMessageNew } from "../../../ErrorMessageNew";
import { ScreenLayout } from "../../../ScreenLayout";
import GreenButton from "../../../GreenButton";
import { FloatLabelInput } from "../../../FloatLabelInput";

type VoiceChallengeViewProps = {
  voiceChallengeManager: any; // Replace 'any' with proper type from your auth0-acul-js library
  onContinue: (code: string, rememberDevice: boolean) => void;
};

export const VoiceChallengeView: React.FC<VoiceChallengeViewProps> = ({
  voiceChallengeManager,
  onContinue,
}) => {
  const codeRef = useRef<HTMLInputElement>(null);
  const rememberDeviceRef = useRef<HTMLInputElement>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);


 const handleSubmit = async (e: React.FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    setIsLoading(true);
    const code = codeRef.current?.value ?? "";
    const rememberDevice = rememberDeviceRef.current?.checked ?? false;

    try {
      await onContinue(code, rememberDevice);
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
      <h2 className="text-3xl font-bold mb-6">{voiceChallengeManager.screen.texts?.title ?? 'Verify your identity'}</h2>
      <ErrorMessageNew title="An error occurred" errors={voiceChallengeManager.transaction.errors} />
      <p className="text-gray-600 mb-6">
         {voiceChallengeManager.screen.texts?.description ?? 'You will receive a voice call to the number'}{" "}
        <b>{voiceChallengeManager.screen.data.phoneNumber}</b>
      </p>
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
          <FloatLabelInput
            type="text"
            id="code"
            label={voiceChallengeManager.screen.texts?.codeLabel ?? 'One time code'}
            ref={codeRef}
            required
            autoFocus
            disabled={isLoading}
          />
        </div>
        {voiceChallengeManager.screen.data.showRememberDevice && (
        <div className="mb-4">
          <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
            <input
              id="rememberDevice"
              name="rememberDevice"
              type="checkbox"
              ref={rememberDeviceRef}
              className="h-4 w-4 rounded border-gray-300"
            />
            {voiceChallengeManager.screen.texts?.rememberDeviceText ?? 'Remember this device for 30 days?'}
          </label>
        </div>
        )}

        <GreenButton type="submit" disabled={isLoading}>
          {voiceChallengeManager.screen.texts?.buttonText ?? 'Continue'}
        </GreenButton>
      </form>
      <div className="text-center">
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

        <div className="text-center">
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

      <div className="text-center">
        <button
          type="button"
          onClick={handleTryAnotherMethod}
          disabled={isLoading}
          className="text-[#00798E] text-sm font-semibold hover:underline disabled:opacity-50"
        >
          {voiceChallengeManager.screen.texts?.tryAnotherMethodText ?? 'Try another method'}
        </button>
      </div>
    </ScreenLayout>
  );
};
