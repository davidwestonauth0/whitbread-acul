// components/LoginView.tsx
import React, { useState } from "react";
import { ErrorMessageNew } from "../../ErrorMessageNew";
import { ScreenLayout } from "../../ScreenLayout";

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
      <h2 className="text-xl text-center font-bold mb-6">
        {webauthnRoamingEnrollmentManager.screen.texts?.title ?? 'Enroll Security Key'}
      </h2>
      <p>
        {texts?.description ?? 'Enroll your security key to enhance your account security.'}
      </p>
      <div className="mt-4 space-y-2"></div>
      <ErrorMessageNew title="An error occurred" errors={webauthnRoamingEnrollmentManager.transaction.errors} />
      <form onSubmit={handleSubmit}>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-nextBlack text-white py-2 px-4 rounded-md hover:bg-blue-700 transition duration-300"
        >
          {texts?.buttonText ?? 'Enroll Security Key'}
        </button>
      </form>

      <div className="mt-4 space-y-2"></div>
      <div className="text-center">
        <a
          onClick={handleTryAnotherMethod}
          style={isLoading ? {pointerEvents: 'none'}: {}}
          className="text-nextBlack hover:underline"
          href="#"
        >
          {texts?.tryAnotherMethodText ?? 'Try Another Method'}
        </a>
      </div>

      <div className="border-t border-gray-300 my-4" />
    </ScreenLayout>
  );
};
