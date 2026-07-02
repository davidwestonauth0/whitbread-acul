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
    <h2 className="text-2xl font-bold text-gray-900 mb-2">{resetPasswordEmailManager.screen.texts?.title ?? 'Help Signing In'}</h2>
    <div className="w-full p-4 max-w-md bg-gray-100 mb-2">
      <p className="text-gray-600 mb-6">{resetPasswordEmailManager.screen.texts?.description ?? "We've sent a reset link to your mobile and to your email address."}</p>
      <p>{resetPasswordEmailManager.screen.texts?.instructionText ?? 'Please check your inbox or text messages and'} <b>{resetPasswordEmailManager.screen.texts?.instructionEmphasisText ?? 'click the link within 30 minutes.'}</b></p>
    </div>
    <div>
      <button
        type="button"
        onClick={() => resetPasswordEmailManager?.resendEmail()}
        className="text-[#00798E] text-sm font-semibold hover:underline disabled:opacity-50"
      >
        {resetPasswordEmailManager.screen.texts?.resendActionText ?? 'I still haven\'t received a link'}
      </button>
    </div>
    <ErrorMessageNew title="An error occurred" errors={resetPasswordEmailManager.transaction.errors} />
  </ScreenLayout>
);
