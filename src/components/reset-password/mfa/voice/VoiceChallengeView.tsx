// components/LoginView.tsx
import React, { useRef, useState } from "react";
import { ErrorMessageNew } from "../../../ErrorMessageNew";
import { ScreenLayout } from "../../../ScreenLayout";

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
      <p>
         {voiceChallengeManager.screen.texts?.description ?? 'You will receive a voice call to the number'}{" "}
        <b>{voiceChallengeManager.screen.data.phoneNumber}</b>
      </p>
      <div className="mt-4 space-y-2"></div>
      <p>{voiceChallengeManager.screen.texts?.enterOtpText ?? 'Enter the OTP quoted on the voice call'}</p>
      <div className="mt-4 space-y-2"></div>
      {voiceChallengeManager.user.enrolledPhoneNumbers &&
        voiceChallengeManager.user.enrolledPhoneNumbers.length > 1 && (
          <div>
            <a
              onClick={handlePickPhone}
              style={isLoading ? {pointerEvents: 'none'}: {}}
              className="text-nextBlack hover:underline"
              href="#"
            >
              {voiceChallengeManager.screen.texts?.pickPhoneText ?? 'Use a different phone number'}
            </a>
          </div>
        )}
      <div className="mt-4 space-y-2"></div>
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label
            htmlFor="code"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            {voiceChallengeManager.screen.texts?.codeLabel ?? 'One time code'}
          </label>
          <input
            type="code"
            id="code"
            autoFocus
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder={voiceChallengeManager.screen.texts?.codePlaceholder ?? 'Enter the code'}
            required
            ref={codeRef}
          />
        </div>
        {voiceChallengeManager.screen.data.showRememberDevice && (
        <div className="mb-4">
          <label
            htmlFor="rememberDevice"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            {voiceChallengeManager.screen.texts?.rememberDeviceText ?? 'Remember this device for 30 days?'}
          </label>
            <input
              id="rememberDevice"
              name="rememberDevice"
              type="checkbox"
              ref={rememberDeviceRef}
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            />
        </div>
        )}

        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-nextBlack text-white py-2 px-4 rounded-md hover:bg-blue-700 transition duration-300"
        >
          {voiceChallengeManager.screen.texts?.buttonText ?? 'Continue'}
        </button>
      </form>
      <div className="mt-4 space-y-2"></div>
      <div className="text-center">
        <a
          onClick={handleResendCode}
          style={isLoading ? {pointerEvents: 'none'}: {}}
          className="text-nextBlack hover:underline"
          href="#"
        >
          {voiceChallengeManager.screen.texts?.resendActionText ?? 'Resend code'}
        </a>
      </div>
      <div className="mt-4 space-y-2"></div>
      {voiceChallengeManager.screen.data.showLinkSms && (

        <div className="text-center">
          <a
            onClick={handleSwitchToSms}
            style={isLoading ? {pointerEvents: 'none'}: {}}
            className="text-nextBlack hover:underline"
            href="#"
          >
            {voiceChallengeManager.screen.texts?.switchToSmsText ?? 'Send a text message instead'}
          </a>
        </div>
       )}


      <div className="mt-4 space-y-2"></div>
      <div className="text-center">
        <a
          onClick={handleTryAnotherMethod}
          style={isLoading ? {pointerEvents: 'none'}: {}}
          className="text-nextBlack hover:underline"
          href="#"
        >
          {voiceChallengeManager.screen.texts?.tryAnotherMethodText ?? 'Try another method'}
        </a>
      </div>
      <div className="border-t border-gray-300 my-4" />
    </ScreenLayout>
  );
};
