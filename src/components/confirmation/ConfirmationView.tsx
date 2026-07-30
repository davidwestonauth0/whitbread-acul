import React, { useState } from 'react';
import { ScreenLayout } from '../ScreenLayout';
import { ErrorMessageNew } from '../ErrorMessageNew';
import GreenButton from '../GreenButton';
import WhiteButton from '../WhiteButton';

type ConfirmationViewProps = { manager: any };

export const ConfirmationView: React.FC<ConfirmationViewProps> = ({ manager }) => {
  const [isLoading, setIsLoading] = useState(false);

  const screenData = manager.screen?.data;
  const email = screenData?.email;
  const org = manager.organization;
  const orgName = org?.displayName ?? org?.name;

  const handleProceed = async () => {
    setIsLoading(true);
    try {
      await manager.proceedToSignup({});
    } catch {
      setIsLoading(false);
    }
  };

  const handleBack = async () => {
    setIsLoading(true);
    try {
      await manager.goBack({});
    } catch {
      setIsLoading(false);
    }
  };

  return (
    <ScreenLayout showBack={false}>
      <h1 className="text-2xl font-bold text-gray-900 mb-2">
        {manager.screen?.texts?.title ?? 'Create Your Account'}
      </h1>
      <p className="text-gray-600 mb-6">
        {manager.screen?.texts?.description ?? "You don't have an account yet. Please confirm to sign up:"}
      </p>

      {email && (
        <div className="bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 mb-4 text-sm text-gray-700">
          {email}
        </div>
      )}

      {orgName && (
        <p className="text-sm text-gray-500 mb-6">
          <span className="font-semibold">{orgName}</span>
        </p>
      )}

      <ErrorMessageNew errors={manager.transaction?.errors} />

      <div className="space-y-3">
        <GreenButton onClick={handleProceed} disabled={isLoading}>
          {manager.screen?.texts?.confirmButtonText ?? 'Confirm'}
        </GreenButton>
        <WhiteButton onClick={handleBack} disabled={isLoading}>
          {manager.screen?.texts?.cancelButtonText ?? 'Cancel'}
        </WhiteButton>
      </div>

      {(manager.screen?.texts?.bottomText) && (
        <p className="mt-6 text-sm text-gray-500 text-center">
          {manager.screen.texts.bottomText}
        </p>
      )}
    </ScreenLayout>
  );
};
