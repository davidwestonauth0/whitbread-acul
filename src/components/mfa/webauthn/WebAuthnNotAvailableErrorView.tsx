import React, { useState } from 'react';
import { ScreenLayout } from '../../ScreenLayout';
import { ErrorMessageNew } from '../../ErrorMessageNew';
import GreenButton from '../../GreenButton';

type WebAuthnNotAvailableErrorViewProps = { manager: any };

export const WebAuthnNotAvailableErrorView: React.FC<WebAuthnNotAvailableErrorViewProps> = ({ manager }) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleTryAnotherMethod = async () => {
    setIsLoading(true);
    try {
      await manager.tryAnotherMethod({});
    } catch {
      setIsLoading(false);
    }
  };

  return (
    <ScreenLayout>
      <div className="mb-6">
        <div className="w-14 h-14 bg-red-100 rounded-full flex items-center justify-center mb-6">
          <svg className="w-7 h-7 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          {manager.screen?.texts?.title ?? 'Passkey not available'}
        </h1>
        <p className="text-gray-600">
          {manager.screen?.texts?.description ?? 'Passkeys are not supported or available on this device. Please use another method to continue.'}
        </p>
      </div>
      <ErrorMessageNew errors={manager.transaction?.errors} />
      <GreenButton onClick={handleTryAnotherMethod} disabled={isLoading}>
        {manager.screen?.texts?.tryAnotherMethodButtonText ?? 'Try Another Method'}
      </GreenButton>
    </ScreenLayout>
  );
};
