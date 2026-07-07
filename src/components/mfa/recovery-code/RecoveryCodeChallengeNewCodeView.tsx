import React, { useState } from 'react';
import { ScreenLayout } from '../../ScreenLayout';
import { ErrorMessageNew } from '../../ErrorMessageNew';
import GreenButton from '../../GreenButton';

type RecoveryCodeChallengeNewCodeViewProps = { manager: any };

export const RecoveryCodeChallengeNewCodeView: React.FC<RecoveryCodeChallengeNewCodeViewProps> = ({ manager }) => {
  const [isLoading, setIsLoading] = useState(false);
  const code: string | null = manager.screen?.data?.textCode ?? null;

  const handleContinue = async () => {
    setIsLoading(true);
    try {
      await manager.continue({});
    } catch {
      setIsLoading(false);
    }
  };

  return (
    <ScreenLayout>
      <h1 className="text-2xl font-bold text-gray-900 mb-2">
        {manager.screen?.texts?.title ?? 'Your new recovery code'}
      </h1>
      <p className="text-gray-600 mb-6">
        {manager.screen?.texts?.description ?? 'Save this recovery code somewhere safe. You can use it if you lose access to your other authentication methods.'}
      </p>
      <ErrorMessageNew errors={manager.transaction?.errors} />

      {code && (
        <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg p-6 text-center mb-4">
          <p className="text-xs text-gray-500 uppercase tracking-widest mb-2 font-semibold">
            {manager.screen?.texts?.recoveryCodeLabel ?? 'Recovery code'}
          </p>
          <code className="text-xl font-mono font-bold text-gray-900 tracking-widest break-all">{code}</code>
        </div>
      )}

      <div className="bg-amber-50 border border-amber-200 rounded-md px-4 py-3 mb-6 flex items-start gap-2">
        <svg className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <p className="text-sm text-amber-700">
          {manager.screen?.texts?.recoveryCodeWarning ?? 'Keep this code private and store it somewhere secure. It will not be shown again.'}
        </p>
      </div>

      <GreenButton onClick={handleContinue} disabled={isLoading}>
        {manager.screen?.texts?.buttonText ?? "I've saved my code"}
      </GreenButton>
    </ScreenLayout>
  );
};
