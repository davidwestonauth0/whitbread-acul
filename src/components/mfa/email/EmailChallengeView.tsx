// components/LoginView.tsx
import React, { useRef, useState } from "react";
import { ErrorMessageNew } from "../../ErrorMessageNew";
import Loader from "../../Loader";
import { ScreenLayout } from "../../ScreenLayout";

type EmailChallengeViewProps = {
  emailChallengeManager: any; // Replace 'any' with proper type from your auth0-acul-js library
};

export const EmailChallengeView: React.FC<EmailChallengeViewProps> = ({
  emailChallengeManager,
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

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ): Promise<void> => {
    e.preventDefault();
    setIsLoading(true);
    const code = codeRef.current?.value ?? "";
    const rememberDevice = rememberDeviceRef.current?.checked ?? false;

    try {
      await emailChallengeManager.continue({ code, rememberDevice });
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
      <h2 className="text-xl text-center font-bold mb-6">
        {emailChallengeManager.screen.texts.title}
      </h2>
      <p>
        {emailChallengeManager.screen.texts.description} <b>{emailChallengeManager.screen.data.email}</b>
      </p>
      <div className="mt-4 space-y-2"></div>
      <ErrorMessageNew title="An error occurred" errors={emailChallengeManager.transaction.errors} />
        {isLoading && (
          <div className="flex-grow flex items-center justify-center">
            <Loader />
          </div>
        )}
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label
            htmlFor="code"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
           {emailChallengeManager.screen.texts.placeholder}
          </label>
          <input
            type="code"
            id="code"
            autoFocus
            className="h-4 w-4 text-black-600 focus:ring-black-500 border-gray-300 rounded"
            required
            ref={codeRef}
          />
        </div>
        {emailChallengeManager.screen.data.showRememberDevice && (
          <div className="mb-4">
            <label
              htmlFor="rememberDevice"
              className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2"
            >
              <input
                id="rememberDevice"
                name="rememberDevice"
                type="checkbox"
                ref={rememberDeviceRef}
                disabled={isLoading}
                className="h-4 w-4 text-black-600 focus:ring-black-500 border-gray-300 rounded"
              />
              {emailChallengeManager.screen.texts.rememberMeText}
            </label>
          </div>
        )}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-nextBlack bold text-white py-2 px-4 rounded-md transition duration-300"
        >
          {emailChallengeManager.screen.texts.buttonText}
        </button>
      </form>
      <div className="mt-4 space-y-2"></div>
      <div>
        <a
          onClick={handleResendCode}
          style={isLoading ? { pointerEvents: "none" } : {}}
          className="text-nextBlack text-sm font-bold text-left hover:underline"
          href="#"
        >
          {emailChallengeManager.screen.texts.resendText} {emailChallengeManager.screen.texts.title.resendActionText}
        </a>
      </div>
      <div className="mt-4 space-y-2"></div>
      <div>
        <a
          onClick={handleTryAnotherMethod}
          style={isLoading ? { pointerEvents: "none" } : {}}
          className="text-nextBlack text-sm font-bold text-left hover:underline"
          href="#"
        >
          {emailChallengeManager.screen.texts.pickAuthenticatorText}
        </a>
      </div>
    </ScreenLayout>
  );
};
