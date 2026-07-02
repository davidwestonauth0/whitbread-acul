import React, { useState } from "react";
import { ErrorMessageNew } from "../../ErrorMessageNew";
import { ScreenLayout } from "../../ScreenLayout";
import GreenButton from "../../GreenButton";

type WebAuthnPlatformEnrollmentViewProps = {
  webauthnPlatformEnrollmentManager: any; // Replace 'any' with proper type from your auth0-acul-js library
};

export const WebAuthnPlatformEnrollmentView: React.FC<WebAuthnPlatformEnrollmentViewProps> = ({
  webauthnPlatformEnrollmentManager,
    }) => {
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const texts = webauthnPlatformEnrollmentManager.screen.texts ?? {};

  const handleRefuseDevice = async (): Promise<void> => {
    setIsLoading(true);
    try {
      await webauthnPlatformEnrollmentManager.refuseEnrollmentOnThisDevice();
    } catch (err) {
      setIsLoading(false);
    }
  };

    const handleSnoozeDevice = async (): Promise<void> => {
      setIsLoading(true);
      try {
        await webauthnPlatformEnrollmentManager.snoozeEnrollment();
      } catch (err) {
        setIsLoading(false);
      }
    };

   const handleSubmit = async (e: React.FormEvent<HTMLFormElement>): Promise<void> => {
      e.preventDefault();
      setIsLoading(true);

      try {
          await webauthnPlatformEnrollmentManager.submitPasskeyCredential();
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
        {webauthnPlatformEnrollmentManager.screen.texts?.title ?? 'Set up Passkey'}
      </h2>
      <p className="text-gray-600 mb-6">
        {texts.description ?? 'Secure your account by adding a passkey. This lets you sign in with your device\'s screen lock, like fingerprint or face ID.'}
      </p>
      <ErrorMessageNew title="An error occurred" errors={webauthnPlatformEnrollmentManager.transaction.errors} />
      <form onSubmit={handleSubmit}>

        <GreenButton
          type="submit"
          disabled={isLoading}
        >
          {(texts.buttonText ?? 'Enroll Passkey')}
        </GreenButton>
      </form>

      <div className="text-center">
        <button
          type="button"
          onClick={handleSnoozeDevice}
          disabled={isLoading}
          className="text-[#00798E] text-sm font-semibold hover:underline disabled:opacity-50"
        >
          {texts.snoozeEnrollmentButtonText ?? 'Remind Me Later'}
        </button>
      </div>

      <div className="text-center">
        <button
          type="button"
          onClick={handleRefuseDevice}
          disabled={isLoading}
          className="text-[#00798E] text-sm font-semibold hover:underline disabled:opacity-50"
        >
          {texts.refuseEnrollmentButtonText ?? 'Not on This Device'}
        </button>
      </div>
    </ScreenLayout>
  );
};
