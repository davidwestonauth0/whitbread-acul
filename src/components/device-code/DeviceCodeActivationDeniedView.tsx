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
      <h2 className="text-2xl font-bold text-gray-900 mb-2">{deviceCodeActivationDeniedManager.screen.texts?.title ?? 'Device Activation Denied'}</h2>
      <p className="text-gray-600 mb-6">
        {deviceCodeActivationDeniedManager.screen.texts?.description ?? 'We are not able to activate your device.'}
      </p>
      <ErrorMessageNew title="An error occurred" errors={deviceCodeActivationDeniedManager.transaction.errors} />
    </ScreenLayout>
  );
};
