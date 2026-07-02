import React, { useRef, useState } from "react";
import { ErrorMessageNew } from "../../../ErrorMessageNew";
import { ScreenLayout } from "../../../ScreenLayout";
import GreenButton from "../../../GreenButton";

type WebAuthnRoamingChallengeViewProps = {
  webauthnRoamingChallengeManager: any; // Replace 'any' with proper type from your auth0-acul-js library
};

export const WebAuthnRoamingChallengeView: React.FC<WebAuthnRoamingChallengeViewProps> = ({
  webauthnRoamingChallengeManager,
    }) => {
    const rememberDeviceRef = useRef<HTMLInputElement>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const texts = webauthnRoamingChallengeManager.screen.texts ?? {};

  const handleTryAnotherMethod = async (): Promise<void> => {
    setIsLoading(true);
    try {
      await webauthnRoamingChallengeManager.tryAnotherMethod();
    } catch (err) {
      setIsLoading(false);
    }
  };

   const handleSubmit = async (e: React.FormEvent<HTMLFormElement>): Promise<void> => {
      e.preventDefault();
      setIsLoading(true);
      const rememberDevice = rememberDeviceRef.current?.checked ?? false;

      try {
          await webauthnRoamingChallengeManager.verify({ rememberDevice: rememberDevice });
      } catch (err) {
      } finally {
        setIsLoading(false);
      }
    };

  return (
    <ScreenLayout>
      <h2 className="text-2xl font-bold text-gray-900 mb-2">
          {texts.title ?? 'Verify with Security Key'}
      </h2>
      <p className="text-gray-600 mb-6">
      {texts.description ?? 'Please insert your security key and follow the browser prompts to continue.'}
      </p>
        {webauthnRoamingChallengeManager.screen?.data.webauthnType && (
          <p className="mt-1 text-sm text-gray-500">
            (Authenticator type: {webauthnRoamingChallengeManager.screen.data.webauthnType})
          </p>
        )}
      <ErrorMessageNew title="An error occurred" errors={webauthnRoamingChallengeManager.transaction.errors} />
      <form onSubmit={handleSubmit}>
        {webauthnRoamingChallengeManager.screen.data.showRememberDevice && (
        <div className="mb-4">
          <label
            htmlFor="rememberDevice"
            className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer"
          >
            <input
              id="rememberDevice"
              name="rememberDevice"
              type="checkbox"
              ref={rememberDeviceRef}
              className="h-4 w-4 rounded border-gray-300"
            />
            {texts.rememberMeText ?? 'Remember this device for 30 days'}
          </label>
        </div>
        )}
        <GreenButton type="submit" disabled={isLoading}>
          {(texts.buttonText ?? 'Verify with Security Key')}
        </GreenButton>
      </form>
      <div className="text-center">
        <button
          type="button"
          onClick={handleTryAnotherMethod}
          disabled={isLoading}
          className="text-[#00798E] text-sm font-semibold hover:underline disabled:opacity-50"
        >
          {texts.pickAuthenticatorText ?? 'Try Another Method'}
        </button>
      </div>
    </ScreenLayout>
  );
};
