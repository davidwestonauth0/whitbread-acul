import React from "react";
import { ScreenLayout } from "../ScreenLayout";

type BruteForceUnblockSuccessViewProps = { manager: any };

export const BruteForceUnblockSuccessView: React.FC<BruteForceUnblockSuccessViewProps> = ({ manager }) => {
  const texts = manager.screen.texts;

  return (
    <ScreenLayout showBack={false}>
      <h1 className="text-2xl font-bold text-gray-900 mb-2">
        {texts?.title ?? "Account unblocked"}
      </h1>
      <p className="text-gray-600">
        {texts?.description ?? "Your account has been successfully unblocked. You can now sign in."}
      </p>
    </ScreenLayout>
  );
};
