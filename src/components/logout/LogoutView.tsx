import React, { useState } from 'react';
import { ScreenLayout } from '../ScreenLayout';
import { ErrorMessageNew } from '../ErrorMessageNew';
import GreenButton from '../GreenButton';
import WhiteButton from '../WhiteButton';

type LogoutViewProps = { logoutManager: any };

export const LogoutView: React.FC<LogoutViewProps> = ({ logoutManager }) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleConfirm = async () => {
    setIsLoading(true);
    try {
      await logoutManager.confirmLogout({ action: 'logout' });
    } catch {
      setIsLoading(false);
    }
  };

  const handleCancel = async () => {
    setIsLoading(true);
    try {
      await logoutManager.confirmLogout({ action: 'cancel' });
    } catch {
      setIsLoading(false);
    }
  };

  return (
    <ScreenLayout showBack={false}>
      <div className="mb-8">
        <div className="w-14 h-14 bg-[#511E61]/10 rounded-full flex items-center justify-center mb-6">
          <svg className="w-7 h-7 text-[#511E61]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          {logoutManager.screen?.texts?.title ?? 'Sign out'}
        </h1>
        <p className="text-gray-600">
          {logoutManager.screen?.texts?.description ?? 'Are you sure you want to sign out of your account?'}
        </p>
      </div>
      <ErrorMessageNew errors={logoutManager.transaction?.errors} />
      <div className="space-y-3">
        <GreenButton onClick={handleConfirm} disabled={isLoading}>
          {logoutManager.screen?.texts?.confirmButtonText ?? 'Sign Out'}
        </GreenButton>
        <WhiteButton onClick={handleCancel} disabled={isLoading}>
          {logoutManager.screen?.texts?.cancelButtonText ?? 'Cancel'}
        </WhiteButton>
      </div>
    </ScreenLayout>
  );
};
