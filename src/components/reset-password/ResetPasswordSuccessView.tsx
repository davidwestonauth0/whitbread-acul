import React from 'react';
import { ScreenLayout } from '../ScreenLayout';
import GreenButton from '../GreenButton';

type ResetPasswordSuccessViewProps = {
  resetPasswordSuccessManager: any;
};

export const ResetPasswordSuccessView: React.FC<ResetPasswordSuccessViewProps> = ({
  resetPasswordSuccessManager,
}) => (
  <ScreenLayout showBack={false}>
    <div className="text-center py-4">
      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
        <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      </div>
      <h1 className="text-2xl font-bold text-gray-900 mb-3">
        {resetPasswordSuccessManager.screen?.texts?.title ?? 'Password changed'}
      </h1>
      <p className="text-gray-600 mb-8">
        {resetPasswordSuccessManager.screen?.texts?.description ?? 'You can now sign in with your new password.'}
      </p>
      <a href={resetPasswordSuccessManager.screen.links?.back_to_app} className="block w-full">
        <GreenButton>
          {resetPasswordSuccessManager.screen?.texts?.buttonText ?? 'Sign in'}
        </GreenButton>
      </a>
    </div>
  </ScreenLayout>
);
