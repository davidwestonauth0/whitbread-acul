import React, { useRef } from "react";
import { ErrorMessageNew } from "../../ErrorMessageNew";
import { ScreenLayout } from "../../ScreenLayout";
import GreenButton from "../../GreenButton";
import { FloatLabelInput } from "../../FloatLabelInput";

type OTPEnrollQRViewProps = {
  manager: any; // Replace 'any' with proper type from your auth0-acul-js library
};

export const OTPEnrollQRView: React.FC<OTPEnrollQRViewProps> = ({
  manager,
}) => {
  const codeRef = useRef<HTMLInputElement>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const code = codeRef.current?.value ?? "";
    manager.continue({ code });
  };

  const handleToggleView = async () => {
    try {
      await manager.toggleView();
    } catch (error) {
      console.error("Failed to toggle view:", error);
    }
  };

  const handleTryAnotherMethod = async () => {
    await manager.tryAnotherMethod();
  };

  return (
    <ScreenLayout>
      <h2 className="text-2xl font-bold text-gray-900 mb-2">
        {manager.screen.texts.title}
      </h2>
      <p className="text-gray-600 mb-6">{manager.screen.texts.description}</p>
      <ErrorMessageNew title="An error occurred" errors={manager.transaction.errors} />
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label
            htmlFor="qr"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            {manager.screen.texts?.scanQRCodeText ?? 'Scan the QR Code'}
          </label>
          {manager.screen.data.qr_code ? (
            <div className="">
              <img
                src={manager.screen.data.qr_code}
                alt="QR Code"
                className="mx-auto"
              />
            </div>
          ) : (
            <p>{manager.screen.texts?.loadingQRCodeText ?? 'Loading QR Code...'}</p>
          )}

          <div className="border-t border-gray-300 my-4" />
          <div className="text-center">
            <button
              type="button"
              onClick={handleToggleView}
              className="text-[#00798E] text-sm font-semibold hover:underline disabled:opacity-50"
            >
              {manager.screen.texts?.troubleScanningText ?? 'Trouble Scanning'}
            </button>
          </div>
        </div>
        <div className="mb-4">
          <FloatLabelInput
            type="text"
            id="code"
            label={manager.screen.texts.placeholder}
            ref={codeRef}
            required
            autoFocus
          />
        </div>
        <GreenButton type="submit">
          {manager.screen.texts.buttonText}
        </GreenButton>
      </form>
      <div>
        <button
          type="button"
          onClick={handleTryAnotherMethod}
          className="text-[#00798E] text-sm font-semibold hover:underline disabled:opacity-50"
        >
          {manager.screen.texts.pickAuthenticatorText}
        </button>
      </div>
    </ScreenLayout>
  );
};
