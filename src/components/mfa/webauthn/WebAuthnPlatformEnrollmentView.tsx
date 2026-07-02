// components/LoginView.tsx
import React, { useState } from "react";
import { ErrorMessageNew } from "../../ErrorMessageNew";
import { ScreenLayout } from "../../ScreenLayout";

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
      <h2 className="text-xl text-center font-bold mb-6">
        {webauthnPlatformEnrollmentManager.screen.texts?.title ?? 'Set up Passkey'}
      </h2>
      <p>
        {texts.description ?? 'Secure your account by adding a passkey. This lets you sign in with your device\'s screen lock, like fingerprint or face ID.'}
      </p>
      <div className="mt-4 space-y-2"></div>
      <ErrorMessageNew title="An error occurred" errors={webauthnPlatformEnrollmentManager.transaction.errors} />
      <form onSubmit={handleSubmit}>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-nextBlack text-white py-2 px-4 rounded-md hover:bg-blue-700 transition duration-300"
        >
          {(texts.buttonText ?? 'Enroll Passkey')}
        </button>
      </form>

      <div className="mt-4 space-y-2"></div>
      <div className="text-center">
        <a
          onClick={handleSnoozeDevice}
          style={isLoading ? {pointerEvents: 'none'}: {}}
          className="text-nextBlack hover:underline"
          href="#"
        >
          {texts.snoozeEnrollmentButtonText ?? 'Remind Me Later'}
        </a>
      </div>

      <div className="mt-4 space-y-2"></div>
      <div className="text-center">
        <a
          onClick={handleRefuseDevice}
          style={isLoading ? {pointerEvents: 'none'}: {}}
          className="text-nextBlack hover:underline"
          href="#"
        >
          {texts.refuseEnrollmentButtonText ?? 'Not on This Device'}
        </a>
      </div>

      <div className="border-t border-gray-300 my-4" />
    </ScreenLayout>
  );
};
