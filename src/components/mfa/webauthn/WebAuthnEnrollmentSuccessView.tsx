// components/LoginView.tsx
import React, { useState } from "react";
import { ErrorMessageNew } from "../../ErrorMessageNew";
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
      <h2 className="text-xl text-center font-bold mb-6">
        {texts.title}
      </h2>
      <p>
          {webauthnEnrollmentSuccessManager.screen.texts?.description ?? `Your device "${screenData.nickname}" has been successfully added to your account.`}
      </p>


      <div className="mt-4 space-y-2"></div>
      <ErrorMessageNew title="An error occurred" errors={webauthnEnrollmentSuccessManager.transaction.errors} />
      <form onSubmit={handleContinue}>
        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-nextBlack text-white py-2 px-4 rounded-md hover:bg-blue-700 transition duration-300"
        >
          {webauthnEnrollmentSuccessManager.screen.texts?.buttonText ?? 'Continue'}
        </button>
      </form>


      <div className="border-t border-gray-300 my-4" />
    </ScreenLayout>
  );
};
