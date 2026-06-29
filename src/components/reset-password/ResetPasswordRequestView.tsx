import React from 'react';
import { ResetPasswordRequestForm } from './ResetPasswordRequestForm';
import { ErrorMessageNew } from '../ErrorMessageNew';
import { ScreenLayout } from '../ScreenLayout';

type ResetPasswordRequestViewProps = {
  resetPasswordRequestManager: any;
};

export const ResetPasswordRequestView: React.FC<ResetPasswordRequestViewProps> = ({
  resetPasswordRequestManager,
}) => (
  <ScreenLayout>
    <h1 className="text-2xl font-bold text-gray-900 mb-2">
      {resetPasswordRequestManager.screen.texts.title}
    </h1>
    <p className="text-gray-600 mb-6">
      Enter your email address and we'll send you a link to reset your password.
    </p>
    <ErrorMessageNew title="Could not continue" errors={resetPasswordRequestManager.transaction.errors} />
    <ResetPasswordRequestForm resetPasswordRequestManager={resetPasswordRequestManager} />
    <div className="mt-4 text-center">
      <button
        type="button"
        onClick={() => resetPasswordRequestManager?.backToLogin()}
        className="text-[#00798E] text-sm font-semibold hover:underline"
      >
        Back to sign in
      </button>
    </div>
  </ScreenLayout>
);
