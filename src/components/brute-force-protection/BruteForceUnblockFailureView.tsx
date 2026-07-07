import React from "react";
import { ScreenLayout } from "../ScreenLayout";

type BruteForceUnblockFailureViewProps = { manager: any };

export const BruteForceUnblockFailureView: React.FC<BruteForceUnblockFailureViewProps> = ({ manager }) => {
  const texts = manager.screen.texts;

  return (
    <ScreenLayout showBack={false}>
      <h1 className="text-2xl font-bold text-gray-900 mb-2">
        {texts?.title ?? "Unable to unblock account"}
      </h1>
      <p className="text-gray-600 mb-6">
        {texts?.description ?? "We were unable to unblock your account at this time. Please contact support if the problem persists."}
      </p>
      {manager.screen.data?.errorType && (
        <p className="text-sm text-gray-500">
          {texts?.errorTypeLabel ?? "Reason:"} {manager.screen.data.errorType}
        </p>
      )}
    </ScreenLayout>
  );
};
