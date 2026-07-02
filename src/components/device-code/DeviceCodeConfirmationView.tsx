import React, { useState } from "react";
import { ErrorMessageNew } from "../ErrorMessageNew";
import { ScreenLayout } from "../ScreenLayout";
import GreenButton from "../GreenButton";
import WhiteButton from "../WhiteButton";

type DeviceCodeConfirmationViewProps = {
  deviceCodeConfirmationManager: any;
};

export const DeviceCodeConfirmationView: React.FC<DeviceCodeConfirmationViewProps> = ({
  deviceCodeConfirmationManager,
}) => {
  const [isLoading, setIsLoading] = useState(false);
  const texts = deviceCodeConfirmationManager.screen.texts;

  const handleConfirm = async () => {
    setIsLoading(true);
    try {
      await deviceCodeConfirmationManager.confirm();
    } catch {
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = async () => {
    setIsLoading(true);
    try {
      await deviceCodeConfirmationManager.cancel();
    } catch {
    } finally {
      setIsLoading(false);
    }
  };

  const code = deviceCodeConfirmationManager.screen?.data?.textCode;

  return (
    <ScreenLayout>
      <h1 className="text-2xl font-bold text-gray-900 mb-2">
        {texts?.title ?? "Confirm your device"}
      </h1>
      <p className="text-gray-600 mb-6">
        {texts?.description ?? "Please confirm this is the code displayed on your device."}
      </p>

      <ErrorMessageNew
        title={texts?.errorTitle ?? "An error occurred"}
        errors={deviceCodeConfirmationManager.transaction.errors}
      />

      {code && (
        <div className="mb-6 px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-center">
          <p className="text-xs font-medium text-gray-500 mb-1">
            {texts?.secureCodeLabel ?? "Secure code"}
          </p>
          <p className="text-2xl font-bold tracking-widest text-gray-900">{code}</p>
        </div>
      )}

      <div className="space-y-3">
        <GreenButton type="button" onClick={handleConfirm} disabled={isLoading}>
          {texts?.buttonText ?? "Confirm"}
        </GreenButton>
        <WhiteButton type="button" onClick={handleCancel} disabled={isLoading}>
          {texts?.cancelActionText ?? "Cancel"}
        </WhiteButton>
      </div>
    </ScreenLayout>
  );
};
