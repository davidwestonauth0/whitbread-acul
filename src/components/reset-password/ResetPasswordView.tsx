import React from 'react';
import { ResetPasswordForm } from './ResetPasswordForm';
import { ErrorMessageNew } from '../ErrorMessageNew';
import { ScreenLayout } from '../ScreenLayout';

type ResetPasswordViewProps = {
  resetPasswordManager: any;
};

export const ResetPasswordView: React.FC<ResetPasswordViewProps> = ({ resetPasswordManager }) => (
  <ScreenLayout>
    <h1 className="text-2xl font-bold text-gray-900 mb-2">
      {resetPasswordManager.screen?.texts?.title ?? 'Set a new password'}
    </h1>
    <p className="text-gray-600 mb-6">
      {resetPasswordManager.screen?.texts?.description ?? 'You will need to use your new password next time you sign in.'}
    </p>
    <ErrorMessageNew
      title={resetPasswordManager.screen?.texts?.errorText ?? 'Could not change your password'}
      errors={resetPasswordManager.transaction.errors}
    />
    <ResetPasswordForm resetPasswordManager={resetPasswordManager} />
  </ScreenLayout>
);
