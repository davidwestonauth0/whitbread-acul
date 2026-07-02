// components/LoginView.tsx
import React, { useRef, useState } from "react";
import { ErrorMessageNew } from "../../ErrorMessageNew";
import { ScreenLayout } from "../../ScreenLayout";

type WebAuthnPlatformChallengeViewProps = {
  webauthnPlatformChallengeManager: any; // Replace 'any' with proper type from your auth0-acul-js library
};

export const WebAuthnPlatformChallengeView: React.FC<WebAuthnPlatformChallengeViewProps> = ({
  webauthnPlatformChallengeManager,
    }) => {
    const rememberDeviceRef = useRef<HTMLInputElement>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const texts = webauthnPlatformChallengeManager.screen.texts ?? {};

  const handleTryAnotherMethod = async (): Promise<void> => {
    setIsLoading(true);
    try {
      await webauthnPlatformChallengeManager.tryAnotherMethod();
    } catch (err) {
      setIsLoading(false);
    }
  };

   const handleSubmit = async (e: React.FormEvent<HTMLFormElement>): Promise<void> => {
      e.preventDefault();
      setIsLoading(true);
      const rememberDevice = rememberDeviceRef.current?.checked ?? false;

      try {
          await webauthnPlatformChallengeManager.verify({ rememberDevice: rememberDevice });
      } catch (err) {
      } finally {
        setIsLoading(false);
      }
    };

  return (
    <ScreenLayout>
      <h2 className="text-xl text-center font-bold mb-6">
        {webauthnPlatformChallengeManager.screen.texts.title}
      </h2>
      <p>
        {texts.description ?? 'Please use your device\'s screen lock (fingerprint, face, PIN) or a connected security key to continue.'}
      </p>
      <div className="mt-4 space-y-2"></div>
      <ErrorMessageNew title="An error occurred" errors={webauthnPlatformChallengeManager.transaction.errors} />
      <form onSubmit={handleSubmit}>
        {webauthnPlatformChallengeManager.screen.data.showRememberDevice && (
        <div className="mb-4">
          <label
            htmlFor="rememberDevice"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            {texts.rememberMeText ?? 'Remember this device for 30 days?'}
          </label>
            <input
              id="rememberDevice"
              name="rememberDevice"
              type="checkbox"
              ref={rememberDeviceRef}
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            />
        </div>
        )}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-nextBlack text-white py-2 px-4 rounded-md hover:bg-blue-700 transition duration-300"
        >
          {(texts.buttonText ?? 'Verify with Device')}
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
          {texts.pickAuthenticatorText ?? 'Try Another Method'}
        </a>
      </div>
      <div className="border-t border-gray-300 my-4" />
    </ScreenLayout>
  );
};
