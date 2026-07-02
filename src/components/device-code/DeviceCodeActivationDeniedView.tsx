// components/LoginView.tsx
import React from "react";
import { ErrorMessageNew } from "../ErrorMessageNew";
import { ScreenLayout } from "../ScreenLayout";

type DeviceCodeActivationDeniedViewProps = {
  deviceCodeActivationDeniedManager: any; // Replace 'any' with proper type from your auth0-acul-js library
};

export const DeviceCodeActivationDeniedView: React.FC<DeviceCodeActivationDeniedViewProps> = ({
  deviceCodeActivationDeniedManager,
    }) => {

  return (
    <ScreenLayout showBack={false}>
      <h2 className="text-3xl font-bold mb-6">{deviceCodeActivationDeniedManager.screen.texts?.title ?? 'Device Activation Denied'}</h2>
      <p>
        {deviceCodeActivationDeniedManager.screen.texts?.description ?? 'We are not able to activate your device.'}
      </p>
      <div className="mt-4 space-y-2"></div>
      <ErrorMessageNew title="An error occurred" errors={deviceCodeActivationDeniedManager.transaction.errors} />
      <div className="mt-4 space-y-2"></div>

      <div className="border-t border-gray-300 my-4" />
    </ScreenLayout>
  );
};
