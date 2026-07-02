import React, { useRef, useState } from "react";
import { ErrorMessageNew } from "../../../ErrorMessageNew";
import { ScreenLayout } from "../../../ScreenLayout";
import GreenButton from "../../../GreenButton";
import { FloatLabelInput } from "../../../FloatLabelInput";

type OTPChallengeViewProps = {
  otpChallengeManager: any; // Replace 'any' with proper type from your auth0-acul-js library
  onContinue: (code: string, rememberDevice: boolean) => void;
};

export const OTPChallengeView: React.FC<OTPChallengeViewProps> = ({
  otpChallengeManager,
  onContinue,
}) => {
  const codeRef = useRef<HTMLInputElement>(null);
  const rememberDeviceRef = useRef<HTMLInputElement>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleTryAnotherMethod = async (): Promise<void> => {
    setIsLoading(true);
    try {
      await otpChallengeManager.tryAnotherMethod();
    } catch (err) {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ): Promise<void> => {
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

  return (
    <ScreenLayout>
      <h2 className="text-3xl font-bold mb-6">{otpChallengeManager.screen.texts?.title ?? 'Verify your identity'}</h2>
      <p className="text-gray-600 mb-6">{otpChallengeManager.screen.texts?.description ?? 'Enter the OTP from your authenticator app'}</p>
      <ErrorMessageNew title="An error occurred" errors={otpChallengeManager.transaction.errors} />
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label
            htmlFor="code"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            {otpChallengeManager.screen.texts?.otpCodeLabel ?? 'One time code'}
          </label>
          <FloatLabelInput
            type="text"
            id="code"
            label={otpChallengeManager.screen.texts?.enterCodeText ?? 'Enter the code'}
            ref={codeRef}
            required
            autoFocus
            disabled={isLoading}
          />
        </div>
        {otpChallengeManager.screen.data.showRememberDevice && (
          <div className="mb-4">
            <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
              <input
                id="rememberDevice"
                name="rememberDevice"
                type="checkbox"
                ref={rememberDeviceRef}
                className="h-4 w-4 rounded border-gray-300"
              />
              {otpChallengeManager.screen.texts?.rememberDeviceText ?? 'Remember this device for 30 days?'}
            </label>
          </div>
        )}
        <GreenButton type="submit" disabled={isLoading}>
          {otpChallengeManager.screen.texts?.buttonText ?? 'Continue'}
        </GreenButton>
      </form>
      <div className="text-center">
        <button
          type="button"
          onClick={handleTryAnotherMethod}
          disabled={isLoading}
          className="text-[#00798E] text-sm font-semibold hover:underline disabled:opacity-50"
        >
          {otpChallengeManager.screen.texts?.tryAnotherMethodText ?? 'Try another method'}
        </button>
      </div>
    </ScreenLayout>
  );
};
