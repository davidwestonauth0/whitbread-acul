import React from 'react';
import { ResetPasswordForm } from './ResetPasswordForm';
import { ErrorMessageNew } from '../ErrorMessageNew';
import { ScreenLayout } from '../ScreenLayout';

type ResetPasswordViewProps = {
  resetPasswordManager: any;
};

export const ResetPasswordView: React.FC<ResetPasswordViewProps> = ({ resetPasswordManager }) => (
  <ScreenLayout>
    <h1 className="text-2xl font-bold text-gray-900 mb-2">Help signing in</h1>
    <div className="border-l-4 border-orange-400 pl-4 mb-6 text-sm text-gray-600">
      <p className="font-semibold text-gray-800 mb-1">Please set a new password</p>
      <p>You will need to use your new details next time you sign in or place an order.</p>
    </div>
    <ErrorMessageNew title="Could not change your password" errors={resetPasswordManager.transaction.errors} />
    <ResetPasswordForm resetPasswordManager={resetPasswordManager} />
  </ScreenLayout>
);
