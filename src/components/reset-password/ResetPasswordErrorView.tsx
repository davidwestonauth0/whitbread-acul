import React from 'react';
import { ScreenLayout } from '../ScreenLayout';
import GreenButton from '../GreenButton';

type ResetPasswordErrorViewProps = {
  resetPasswordErrorManager: any;
};

export const ResetPasswordErrorView: React.FC<ResetPasswordErrorViewProps> = ({
  resetPasswordErrorManager,
}) => (
  <ScreenLayout showBack={false}>
    <div className="text-center py-4">
      <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
        <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </div>
      <h1 className="text-2xl font-bold text-gray-900 mb-3">Password reset failed</h1>
      <p className="text-gray-600 mb-4">Your password change was not successful.</p>
      {resetPasswordErrorManager.transaction.errors?.map((err: any, i: number) => (
        <p key={i} className="text-sm text-red-600 mb-2">{err.message}</p>
      ))}
      <div className="mt-6">
        <a href={resetPasswordErrorManager.screen.links?.back_to_app} className="block w-full">
          <GreenButton>Back to Application</GreenButton>
        </a>
      </div>
    </div>
  </ScreenLayout>
);
