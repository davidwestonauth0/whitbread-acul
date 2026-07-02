import React, { useState, useEffect, useRef, useCallback } from "react";
import { ErrorMessageNew } from "../../../ErrorMessageNew";
import { ScreenLayout } from "../../../ScreenLayout";
import GreenButton from "../../../GreenButton";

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
      <h2 className="text-3xl font-bold mb-6">{pushChallengeManager.screen.texts?.title ?? 'Verify your identity'}</h2>
      <p className="mt-2 text-left text-sm text-gray-600">
        {pushChallengeManager.screen.texts?.description ?? 'We have sent a push notification to your Pulse App on the following device:'}
        {deviceName && (
          <b><span className="font-medium"> ({deviceName})</span></b>
        )}
      </p>

      <div className="border-t border-gray-300 my-4" />

      <ErrorMessageNew title="An error occurred" errors={pushChallengeManager.transaction.errors} />

      <div className="flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500" />
      </div>
      <p className="text-center text-sm text-gray-500">
        {pushChallengeManager.screen.texts?.approveRequestText ?? 'Approve the request in the Pulse App'}
      </p>

      {showRememberDevice && (
        <div className="flex items-center flex-start">
          <input
            id="rememberDevice"
            type="checkbox"
            checked={rememberDevice}
            onChange={(e) => setRememberDevice(e.target.checked)}
            className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
          />
          <label
            htmlFor="rememberDevice"
            className="ml-2 block text-sm text-left text-gray-700"
          >
            {pushChallengeManager.screen.texts?.rememberDeviceText ?? 'Remember this device?'}
          </label>
        </div>
      )}

      <div className="text-center">
        <button
          type="button"
          onClick={handleResend}
          disabled={isLoading}
          className="text-[#00798E] text-sm font-semibold hover:underline disabled:opacity-50"
        >
          {pushChallengeManager.screen.texts?.resendActionText ?? 'Resend Notification'}
        </button>
      </div>

      <GreenButton onClick={handleEnterCodeManually} disabled={isLoading}>
        {pushChallengeManager.screen.texts?.buttonText ?? 'Enter code instead'}
      </GreenButton>

      <div className="text-center">
        <button
          type="button"
          onClick={handleTryAnotherMethod}
          disabled={isLoading}
          className="text-[#00798E] text-sm font-semibold hover:underline disabled:opacity-50"
        >
          {pushChallengeManager.screen.texts?.tryAnotherMethodText ?? 'Try another method'}
        </button>
      </div>
    </ScreenLayout>
  );
};
