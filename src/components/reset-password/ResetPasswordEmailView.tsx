// components/LoginView.tsx
import React from "react";
import { ErrorMessageNew } from "../ErrorMessageNew";
import { ScreenLayout } from "../ScreenLayout";

type ResetPasswordEmailViewProps = {
  resetPasswordEmailManager: any; // Replace 'any' with proper type from your auth0-acul-js library
};

export const ResetPasswordEmailView: React.FC<ResetPasswordEmailViewProps> = ({
  resetPasswordEmailManager,
}) => (
  <ScreenLayout showBack={false}>
    <h2 className="text-xl text-center font-bold mb-6">Help Signing In</h2>
    <div className="w-full p-4 max-w-md bg-gray-100 mb-2">
      <p>We've sent a reset link to your mobile and to your email address.</p>
      <div className="mt-4 space-y-2"></div>
      <p>Please check your inbox or text messages and <b>click the link within 30 minutes.</b></p>
    </div>
    <div className="mt-4 space-y-2"></div>
    <div>
      <a
        onClick={() => resetPasswordEmailManager?.resendEmail()}
        href="#"
        className="text-nextBlack bolf underline"
      >
         I still haven't received a link
      </a>
    </div>
    <ErrorMessageNew title="An error occurred" errors={resetPasswordEmailManager.transaction.errors} />
    <div className="mt-4 space-y-2">
    </div>
  </ScreenLayout>
);
