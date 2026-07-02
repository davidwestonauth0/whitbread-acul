import React, { useState } from "react";
import { ErrorMessageNew } from "../../ErrorMessageNew";
import { ScreenLayout } from "../../ScreenLayout";
import GreenButton from "../../GreenButton";

type WebAuthnRoamingEnrollmentViewProps = {
  webauthnRoamingEnrollmentManager: any; // Replace 'any' with proper type from your auth0-acul-js library
};

export const WebAuthnRoamingEnrollmentView: React.FC<WebAuthnRoamingEnrollmentViewProps> = ({
  webauthnRoamingEnrollmentManager,
    }) => {
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const texts = webauthnRoamingEnrollmentManager.screen.texts ?? {};

  const handleTryAnotherMethod = async (): Promise<void> => {
    setIsLoading(true);
    try {
      await webauthnRoamingEnrollmentManager.tryAnotherMethod();
    } catch (err) {
      setIsLoading(false);
    }
  };

   const handleSubmit = async (e: React.FormEvent<HTMLFormElement>): Promise<void> => {
      e.preventDefault();
      setIsLoading(true);

      try {
          await webauthnRoamingEnrollmentManager.enroll();
      } catch (error) {
        console.error('Passkey enrollment failed:', error);
//         if (error.name && error.message) { // Check if it looks like a WebAuthn error
//           await webauthnPlatformEnrollmentManager.reportBrowserError({ error: { name: error.name, message: error.message } });
//         }
      } finally {
        setIsLoading(false);
      }
    };

  return (
    <ScreenLayout>
      <h2 className="text-2xl font-bold text-gray-900 mb-2">
        {webauthnRoamingEnrollmentManager.screen.texts?.title ?? 'Enroll Security Key'}
      </h2>
      <p className="text-gray-600 mb-6">
        {texts?.description ?? 'Enroll your security key to enhance your account security.'}
      </p>
      <ErrorMessageNew title="An error occurred" errors={webauthnRoamingEnrollmentManager.transaction.errors} />
      <form onSubmit={handleSubmit}>
        <GreenButton type="submit" disabled={isLoading}>
          {texts?.buttonText ?? 'Enroll Security Key'}
        </GreenButton>
      </form>

      <div className="text-center">
        <button
          type="button"
          onClick={handleTryAnotherMethod}
          disabled={isLoading}
          className="text-[#00798E] text-sm font-semibold hover:underline disabled:opacity-50"
        >
          {texts?.tryAnotherMethodText ?? 'Try Another Method'}
        </button>
      </div>
    </ScreenLayout>
  );
};
