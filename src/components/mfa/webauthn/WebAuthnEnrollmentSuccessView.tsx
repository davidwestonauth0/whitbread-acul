import React, { useState } from "react";
import { ErrorMessageNew } from "../../ErrorMessageNew";
import GreenButton from "../../GreenButton";
import { ScreenLayout } from "../../ScreenLayout";

type WebAuthnEnrollmentSuccessViewProps = {
  webauthnEnrollmentSuccessManager: any; // Replace 'any' with proper type from your auth0-acul-js library
};

export const WebAuthnEnrollmentSuccessView: React.FC<WebAuthnEnrollmentSuccessViewProps> = ({
  webauthnEnrollmentSuccessManager,
}) => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const texts = webauthnEnrollmentSuccessManager.screen.texts ?? {};
  const screenData = webauthnEnrollmentSuccessManager.screen.data ?? {};


  const handleContinue = async (e: React.FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await webauthnEnrollmentSuccessManager.continue();
    } catch (err) {
    } finally {
      setIsLoading(false);
    }
  };


  return (
    <ScreenLayout showBack={false}>
      <h2 className="text-2xl font-bold text-gray-900 mb-2">
        {texts.title}
      </h2>
      <p className="text-gray-600 mb-6">
          {webauthnEnrollmentSuccessManager.screen.texts?.description ?? `Your device "${screenData.nickname}" has been successfully added to your account.`}
      </p>

      <ErrorMessageNew title="An error occurred" errors={webauthnEnrollmentSuccessManager.transaction.errors} />
      <form onSubmit={handleContinue}>
        <GreenButton type="submit" disabled={isLoading}>
          {webauthnEnrollmentSuccessManager.screen.texts?.buttonText ?? 'Continue'}
        </GreenButton>
      </form>
    </ScreenLayout>
  );
};
