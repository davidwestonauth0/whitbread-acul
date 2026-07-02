import React, { useState, useRef } from "react";
import { ErrorMessageNew } from "../ErrorMessageNew";
import { ScreenLayout } from "../ScreenLayout";
import GreenButton from "../GreenButton";
import { FloatLabelInput } from "../FloatLabelInput";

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
      <p className="text-gray-600 mb-6">
        {deviceCodeActivationManager.screen.texts?.description ?? 'Enter the code displayed on your device'}
      </p>
      <ErrorMessageNew title="An error occurred" errors={deviceCodeActivationManager.transaction.errors} />
      <form onSubmit={handleSubmit}>
        <FloatLabelInput
          type="text"
          id="code"
          label={deviceCodeActivationManager.screen.texts?.codeLabel ?? 'One time code'}
          ref={codeRef}
          required
          autoFocus
          disabled={isLoading}
        />
        <GreenButton type="submit" disabled={isLoading}>
          {deviceCodeActivationManager.screen.texts?.buttonText ?? 'Continue'}
        </GreenButton>
      </form>
    </ScreenLayout>
  );
};
