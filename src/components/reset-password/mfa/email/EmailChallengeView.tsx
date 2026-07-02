import React, { useRef, useState } from "react";
import { ErrorMessageNew } from "../../../ErrorMessageNew";
import { ScreenLayout } from "../../../ScreenLayout";
import GreenButton from "../../../GreenButton";
import { FloatLabelInput } from "../../../FloatLabelInput";

type EmailChallengeViewProps = {
  emailChallengeManager: any; // Replace 'any' with proper type from your auth0-acul-js library
  onContinue: (code: string, rememberDevice: boolean) => void;
};

export const EmailChallengeView: React.FC<EmailChallengeViewProps> = ({
  emailChallengeManager,
  onContinue,
    }) => {
  const codeRef = useRef<HTMLInputElement>(null);
    const rememberDeviceRef = useRef<HTMLInputElement>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);


  const handleTryAnotherMethod = async (): Promise<void> => {
    setIsLoading(true);
    try {
      await emailChallengeManager.tryAnotherMethod();
    } catch (err) {
      setIsLoading(false);
    }
  };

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


    const handleResendCode = async (): Promise<void> => {
      setIsLoading(true);
      try {
        await emailChallengeManager.resendCode();
        // Could set a success message here if needed
      } catch (err) {
      } finally {
        setIsLoading(false);
      }
    };

  return (
    <ScreenLayout>
      <h2 className="text-3xl font-bold mb-6">{emailChallengeManager.screen.texts?.title ?? 'Verify your identity'}</h2>
      <p>
        {emailChallengeManager.screen.texts?.description ?? 'We have sent a one time code to the email'}{" "}
        <b>{emailChallengeManager.screen.data.email}</b>
      </p>
      <ErrorMessageNew title="An error occurred" errors={emailChallengeManager.transaction.errors} />
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <FloatLabelInput
            type="text"
            id="code"
            label={emailChallengeManager.screen.texts?.codeLabel ?? 'One time code'}
            ref={codeRef}
            required
            autoFocus
            disabled={isLoading}
          />
        </div>
        {emailChallengeManager.screen.data.showRememberDevice && (
        <div className="mb-4">
          <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
            <input
              id="rememberDevice"
              name="rememberDevice"
              type="checkbox"
              ref={rememberDeviceRef}
              className="h-4 w-4 rounded border-gray-300"
            />
            {emailChallengeManager.screen.texts?.rememberDeviceText ?? 'Remember this device for 30 days?'}
          </label>
        </div>
        )}
        <GreenButton type="submit" disabled={isLoading}>
          {emailChallengeManager.screen.texts?.buttonText ?? 'Continue'}
        </GreenButton>
      </form>
      <div className="text-center">
        <button
          type="button"
          onClick={handleResendCode}
          disabled={isLoading}
          className="text-[#00798E] text-sm font-semibold hover:underline disabled:opacity-50"
        >
          {emailChallengeManager.screen.texts?.resendActionText ?? 'Resend code'}
        </button>
      </div>
      <div className="text-center">
        <button
          type="button"
          onClick={handleTryAnotherMethod}
          disabled={isLoading}
          className="text-[#00798E] text-sm font-semibold hover:underline disabled:opacity-50"
        >
          {emailChallengeManager.screen.texts?.tryAnotherMethodText ?? 'Try another method'}
        </button>
      </div>
    </ScreenLayout>
  );
};
