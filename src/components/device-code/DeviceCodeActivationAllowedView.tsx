// components/LoginView.tsx
import React from "react";
import { ErrorMessageNew } from "../ErrorMessageNew";
import { ScreenLayout } from "../ScreenLayout";

type DeviceCodeActivationAllowedViewProps = {
  deviceCodeActivationAllowedManager: any; // Replace 'any' with proper type from your auth0-acul-js library
};

export const DeviceCodeActivationAllowedView: React.FC<DeviceCodeActivationAllowedViewProps> = ({
  deviceCodeActivationAllowedManager,
    }) => {

  return (
    <ScreenLayout showBack={false}>
      <h2 className="text-3xl font-bold mb-6">{deviceCodeActivationAllowedManager.screen.texts?.title ?? 'Device Code Activation Allowed'}</h2>
      <div className="mt-4 space-y-2"></div>
      <ErrorMessageNew title="An error occurred" errors={deviceCodeActivationAllowedManager.transaction.errors} />
      <div className="mt-4 space-y-2"></div>

      <div className="border-t border-gray-300 my-4" />
    </ScreenLayout>
  );
};
