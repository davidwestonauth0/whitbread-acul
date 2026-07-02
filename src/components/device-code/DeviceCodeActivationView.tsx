// components/LoginView.tsx
import React, { useState, useRef } from "react";
import { ErrorMessageNew } from "../ErrorMessageNew";
import { ScreenLayout } from "../ScreenLayout";

type DeviceCodeActivationViewProps = {
  deviceCodeActivationManager: any; // Replace 'any' with proper type from your auth0-acul-js library
};

export const DeviceCodeActivationView: React.FC<DeviceCodeActivationViewProps> = ({
  deviceCodeActivationManager,
    }) => {
  const codeRef = useRef<HTMLInputElement>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);


   const handleSubmit = async (e: React.FormEvent<HTMLFormElement>): Promise<void> => {
      e.preventDefault();
      setIsLoading(true);
      const code = codeRef.current?.value ?? "";

      try {
        await deviceCodeActivationManager.continue(code);
      } catch (err) {
      } finally {
        setIsLoading(false);
      }
    };

  return (
    <ScreenLayout>
      <h2 className="text-3xl font-bold mb-6">{deviceCodeActivationManager.screen.texts?.title ?? 'Device Activation'}</h2>
      <p>
        {deviceCodeActivationManager.screen.texts?.description ?? 'Enter the code displayed on your device'}
      </p>
      <div className="mt-4 space-y-2"></div>
      <ErrorMessageNew title="An error occurred" errors={deviceCodeActivationManager.transaction.errors} />
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label
            htmlFor="code"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            {deviceCodeActivationManager.screen.texts?.codeLabel ?? 'One time code'}
          </label>
          <input
            type="code"
            id="code"
            autoFocus
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder={deviceCodeActivationManager.screen.texts?.codePlaceholder ?? 'Enter the code'}
            required
            ref={codeRef}
          />
        </div>
        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-nextBlack text-white py-2 px-4 rounded-md hover:bg-blue-700 transition duration-300"
        >
          {deviceCodeActivationManager.screen.texts?.buttonText ?? 'Continue'}
        </button>
      </form>
      <div className="mt-4 space-y-2"></div>

      <div className="border-t border-gray-300 my-4" />
    </ScreenLayout>
  );
};
