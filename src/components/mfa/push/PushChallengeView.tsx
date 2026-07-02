// components/LoginView.tsx
import React, { useState, useEffect, useRef, useCallback } from "react";
import { ErrorMessageNew } from "../../ErrorMessageNew";
import { ScreenLayout } from "../../ScreenLayout";
import Loader from "../../Loader";
import WhiteButton from "../../WhiteButton"; // Assuming you have this


type PushChallengeViewProps = {
  pushChallengeManager: any; // Replace 'any' with proper type from your auth0-acul-js library
};

export const PushChallengeView: React.FC<PushChallengeViewProps> = ({
  pushChallengeManager,
}) => {
  const [isLoading, setIsLoading] = useState(false);
  const [rememberDevice, setRememberDevice] = useState(false);
  const pollInterval: React.MutableRefObject<number> = useRef(0);
  const { deviceName, showRememberDevice } =
    pushChallengeManager.screen.data || {};

  // Initialize form values from untrustedData
  useEffect(() => {
    // Use untrustedData to prepopulate form fields if available
    const savedFormData = pushChallengeManager.untrustedData.submittedFormData;
    if (savedFormData?.rememberDevice !== undefined) {
      setRememberDevice(savedFormData.rememberDevice);
    }
  }, []);

  const startPolling = useCallback(async () => {
    pushChallengeManager.continue({ rememberDevice });
  }, [pushChallengeManager, rememberDevice]);

  useEffect(() => {
    clearInterval(pollInterval.current);
    pollInterval.current = setInterval(startPolling, 5000);

    return () => {
      clearInterval(pollInterval.current);
    };
  }, [startPolling]);

  const handleResend = async () => {
    setIsLoading(true);
    try {
      await pushChallengeManager.resendPushNotification({ rememberDevice });
    } catch (err) {
      console.log(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleEnterCodeManually = async () => {
    setIsLoading(true);
    try {
      await pushChallengeManager.enterCodeManually({ rememberDevice });
    } catch (err) {
      console.log(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleTryAnotherMethod = async () => {
    setIsLoading(true);
    try {
      await pushChallengeManager.tryAnotherMethod({ rememberDevice });
    } catch (err) {
      console.log(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ScreenLayout>
      <h2 className="text-xl text-center font-bold mb-6">
        {pushChallengeManager.screen.texts.title}
      </h2>
      <p className="mt-2 text-left text-sm text-gray-600">
        {pushChallengeManager.screen.texts.description} <b>{deviceName}</b>
      </p>

      <ErrorMessageNew title="Check your mobile app" errors={pushChallengeManager.transaction.errors} />
      <div className="mt-4 space-y-2"></div>

      <p>{pushChallengeManager.screen.texts.placeholder}</p>
      <div className="mt-4 space-y-2"></div>
      <div>
        <a
          onClick={handleResend}
          style={isLoading ? { pointerEvents: "none" } : {}}
          className="text-nextBlack text-sm font-bold text-left hover:underline"
          href="#"
        >
          {pushChallengeManager.screen.texts.resendText} {pushChallengeManager.screen.texts.resendActionText}
        </a>
      </div>
      <div className="mt-4 space-y-2"></div>

      {isLoading && (
        <div className="flex-grow flex items-center justify-center">
          <Loader />
        </div>
      )}
      <div className="flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500" />
      </div>
      <div className="mt-4 space-y-2"></div>
      <p className="text-center text-sm text-gray-500">
        {pushChallengeManager.screen.texts?.approveRequestText ?? 'Approve the request in the App'}
      </p>
      <div className="mt-4 space-y-2"></div>

      {showRememberDevice && (
        <div className="mb-4">
          <label
            htmlFor="rememberDevice"
            className="flex items-center gap-2 text-sm font-medium text-gray-700"
          >
            <input
              id="rememberDevice"
              name="rememberDevice"
              type="checkbox"
              disabled={isLoading}
              className="h-4 w-4 text-black-600 focus:ring-black-500 border-gray-300 rounded"
            />
            {pushChallengeManager.screen.texts.rememberMeText}
          </label>
        </div>
      )}

      <div className="mt-4 space-y-2"></div>

      <WhiteButton
        onClick={handleEnterCodeManually}
        disabled={isLoading}
      >
        {pushChallengeManager.screen.texts?.enterCodeInsteadText ?? 'Enter code instead'}
      </WhiteButton>

      <div className="mt-4 space-y-2"></div>
      <div>
        <a
          onClick={handleTryAnotherMethod}
          style={isLoading ? { pointerEvents: "none" } : {}}
          className="text-nextBlack text-sm font-bold text-left hover:underline"
          href="#"
        >
          {pushChallengeManager.screen.texts.pickAuthenticatorText}
        </a>
      </div>
    </ScreenLayout>
  );
};
