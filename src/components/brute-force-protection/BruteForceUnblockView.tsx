import React, { useState } from "react";
import { ScreenLayout } from "../ScreenLayout";
import { ErrorMessageNew } from "../ErrorMessageNew";
import GreenButton from "../GreenButton";

type BruteForceUnblockViewProps = { manager: any };

export const BruteForceUnblockView: React.FC<BruteForceUnblockViewProps> = ({ manager }) => {
  const [isLoading, setIsLoading] = useState(false);
  const texts = manager.screen.texts;

  const handleUnblock = async () => {
    setIsLoading(true);
    try {
      await manager.unblockAccount();
    } catch {
      setIsLoading(false);
    }
  };

  return (
    <ScreenLayout>
      <h1 className="text-2xl font-bold text-gray-900 mb-2">
        {texts?.title ?? "Unblock your account"}
      </h1>
      <p className="text-gray-600 mb-6">
        {texts?.description ?? "Your account has been temporarily locked due to too many failed login attempts. Click below to unblock it."}
      </p>
      <ErrorMessageNew
        title={texts?.errorTitle ?? "Could not unblock account"}
        errors={manager.transaction.errors}
      />
      <GreenButton type="button" onClick={handleUnblock} disabled={isLoading}>
        {texts?.buttonText ?? "Unblock account"}
      </GreenButton>
    </ScreenLayout>
  );
};
