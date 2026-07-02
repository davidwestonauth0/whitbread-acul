import React, { useEffect, useRef, useCallback } from "react";
import { ErrorMessageNew } from "../../ErrorMessageNew";
import { ScreenLayout } from "../../ScreenLayout";

type PushEnrollQRViewProps = {
  pushEnrollQRManager: any; // Replace 'any' with proper type from your auth0-acul-js library
};

export const PushEnrollQRView: React.FC<PushEnrollQRViewProps> = ({
  pushEnrollQRManager,
}) => {

  const pollInterval: React.MutableRefObject<number> = useRef(0);

  const startPolling = useCallback(async () => {
        let continueForm: HTMLFormElement = document.getElementById('continueForm') as HTMLFormElement;
        console.log(continueForm)
        continueForm.submit();
  }, [pushEnrollQRManager]);

  useEffect(() => {
    clearInterval(pollInterval.current);
    pollInterval.current = setInterval(startPolling, 5000);

    return () => {
      clearInterval(pollInterval.current);
    };
  }, [startPolling]);

  const handleTryAnotherMethod = async () => {
    await pushEnrollQRManager.pickAuthenticator();
  };

  return (
    <ScreenLayout>
      <h2 className="text-2xl font-bold text-gray-900 mb-2">
        {pushEnrollQRManager.screen.texts.title}
      </h2>
      <p className="text-gray-600 mb-6">{pushEnrollQRManager.screen.texts.description}</p>
      <ErrorMessageNew title="An error occurred" errors={pushEnrollQRManager.transaction.errors} />
      <div className="mb-4">
        <label
          htmlFor="qr"
          className="block text-sm font-medium text-gray-700 mb-2"
        >
          {pushEnrollQRManager.screen.texts?.scanQRCodeText ?? 'Scan the QR Code'}
        </label>
        {pushEnrollQRManager.screen.data.qrCode ? (
          <div className="">
            <img
              src={pushEnrollQRManager.screen.data.qrCode}
              alt="QR Code"
              className="mx-auto"
            />
          </div>
        ) : (
          <p>{pushEnrollQRManager.screen.texts?.loadingQRCodeText ?? 'Loading QR Code...'}</p>
        )}
      </div>

      <form method="POST" action="#continueForm" id="continueForm">
          <input type="hidden" name="state" value={pushEnrollQRManager.transaction.state} />
      </form>

      <div>
        <button
          type="button"
          onClick={handleTryAnotherMethod}
          className="text-[#00798E] text-sm font-semibold hover:underline disabled:opacity-50"
        >
          {pushEnrollQRManager.screen.texts.pickAuthenticatorText}
        </button>
      </div>
    </ScreenLayout>
  );
};
