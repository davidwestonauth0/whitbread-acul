import React, { useState } from "react";
import { ErrorMessageNew } from "../../ErrorMessageNew";
import GreenButton from "../../GreenButton";
import { ScreenLayout } from "../../ScreenLayout";

type WebAuthnErrorViewProps = {
  webauthnErrorManager: any; // Replace 'any' with proper type from your auth0-acul-js library
};

export const WebAuthnErrorView: React.FC<WebAuthnErrorViewProps> = ({
  webauthnErrorManager,
}) => {
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleTryAnotherMethod = async (): Promise<void> => {
    setIsLoading(true);
    try {
      await webauthnErrorManager.tryAnotherMethod();
    } catch (err) {
      setIsLoading(false);
    }
  };

  const handleTryAgain = async (
    e: React.FormEvent<HTMLFormElement>
  ): Promise<void> => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await webauthnErrorManager.tryAgain();
    } catch (err) {
    } finally {
      setIsLoading(false);
    }
  };

  const handleUsePassword = async (): Promise<void> => {
    setIsLoading(true);
    try {
      await webauthnErrorManager.usePassword();
    } catch (err) {
      setIsLoading(false);
    }
  };

  const handleNoThanks = async (): Promise<void> => {
    setIsLoading(true);
    try {
      await webauthnErrorManager.noThanks();
    } catch (err) {
      setIsLoading(false);
    }
  };

  return (
    <ScreenLayout>
      <h2 className="text-2xl font-bold text-gray-900 mb-2">
        {webauthnErrorManager.screen.texts?.title ?? 'Error'}
      </h2>
      <p className="text-gray-600 mb-6">
        {webauthnErrorManager.screen.texts.description ?? 'There was an issue with your security key or built-in authenticator.'}
      </p>
      {webauthnErrorManager.screen.data && (
        <div className="bg-red-50 p-3 rounded-md border border-red-200 text-sm text-red-700">
          <p><strong>Error Type:</strong> {webauthnErrorManager.screen.data.errorType}</p>
          <p><strong>Authenticator Type:</strong> {webauthnErrorManager.screen.data.webauthnType}</p>
        </div>
      )}

      <ErrorMessageNew title="An error occurred" errors={webauthnErrorManager.transaction.errors} />
      <form onSubmit={handleTryAgain}>
        <GreenButton type="submit" disabled={isLoading}>
          {webauthnErrorManager.screen.texts.tryAgainButtonText ?? 'Try Again'}
        </GreenButton>
      </form>
      <div className="text-center">
        <button
          type="button"
          onClick={handleTryAnotherMethod}
          disabled={isLoading}
          className="text-[#00798E] text-sm font-semibold hover:underline disabled:opacity-50"
        >
          {webauthnErrorManager.screen.texts.tryAnotherMethodButtonText ?? 'Try Another Method'}
        </button>
      </div>

      <div className="text-center">
        <button
          type="button"
          onClick={handleUsePassword}
          disabled={isLoading}
          className="text-[#00798E] text-sm font-semibold hover:underline disabled:opacity-50"
        >
          {webauthnErrorManager.screen.texts.usePasswordButtonText ?? 'Use Password Instead'}
        </button>
      </div>

      <div className="text-center">
        <button
          type="button"
          onClick={handleNoThanks}
          disabled={isLoading}
          className="text-[#00798E] text-sm font-semibold hover:underline disabled:opacity-50"
        >
          {webauthnErrorManager.screen.texts.noThanksButtonText ?? 'No Thanks / Decline'}
        </button>
      </div>
    </ScreenLayout>
  );
};
