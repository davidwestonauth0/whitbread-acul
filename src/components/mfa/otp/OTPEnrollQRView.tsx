// components/LoginView.tsx
import React, { useRef } from "react";
import { ErrorMessageNew } from "../../ErrorMessageNew";
import { ScreenLayout } from "../../ScreenLayout";

type OTPEnrollQRViewProps = {
  otpEnrollQRManager: any; // Replace 'any' with proper type from your auth0-acul-js library
};

export const OTPEnrollQRView: React.FC<OTPEnrollQRViewProps> = ({
  otpEnrollQRManager,
}) => {
  const codeRef = useRef<HTMLInputElement>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const code = codeRef.current?.value ?? "";
    otpEnrollQRManager.continue({ code });
  };

  const handleToggleView = async () => {
    try {
      await otpEnrollQRManager.toggleView();
    } catch (error) {
      console.error("Failed to toggle view:", error);
    }
  };

  const handleTryAnotherMethod = async () => {
    await otpEnrollQRManager.tryAnotherMethod();
  };

  return (
    <ScreenLayout>
      <h2 className="text-xl text-center font-bold mb-6">
        {otpEnrollQRManager.screen.texts.title}
      </h2>
      <p>{otpEnrollQRManager.screen.texts.description}</p>
      <div className="mt-4 space-y-2"></div>
      <ErrorMessageNew title="An error occurred" errors={otpEnrollQRManager.transaction.errors} />
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label
            htmlFor="qr"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            {otpEnrollQRManager.screen.texts?.scanQRCodeText ?? 'Scan the QR Code'}
          </label>
          {otpEnrollQRManager.screen.data.qr_code ? (
            <div className="">
              <img
                src={otpEnrollQRManager.screen.data.qr_code}
                alt="QR Code"
                className="mx-auto"
              />
            </div>
          ) : (
            <p>{otpEnrollQRManager.screen.texts?.loadingQRCodeText ?? 'Loading QR Code...'}</p>
          )}

          <div className="border-t border-gray-300 my-4" />
          <div className="text-center">
            <a
              onClick={handleToggleView}
              className="text-nextBlack hover:underline"
              href="#"
            >
              {otpEnrollQRManager.screen.texts?.troubleScanningText ?? 'Trouble Scanning'}
            </a>
          </div>
        </div>
        <div className="mb-4">
          <label
            htmlFor="code"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            {otpEnrollQRManager.screen.texts.placeholder}
          </label>
          <input
            type="code"
            id="code"
            autoFocus
            className="w-full px-3 py-2 border border-black-300 rounded-md focus:outline-none"
            required
            ref={codeRef}
          />
        </div>
        <button
          type="submit"
          className="w-full bg-nextBlack bold text-white py-2 px-4 rounded-md transition duration-300"
        >
          {otpEnrollQRManager.screen.texts.buttonText}
        </button>
      </form>
      <div className="mt-4 space-y-2"></div>
      <div>
        <a
          onClick={handleTryAnotherMethod}
          className="text-nextBlack text-sm font-bold text-left hover:underline"
          href="#"
        >
          {otpEnrollQRManager.screen.texts.pickAuthenticatorText}
        </a>
      </div>
    </ScreenLayout>
  );
};
