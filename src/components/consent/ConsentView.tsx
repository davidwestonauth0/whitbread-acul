import React, { useState } from 'react';
import { ScreenLayout } from '../ScreenLayout';
import { ErrorMessageNew } from '../ErrorMessageNew';
import GreenButton from '../GreenButton';
import WhiteButton from '../WhiteButton';

type ConsentViewProps = { manager: any };

export const ConsentView: React.FC<ConsentViewProps> = ({ manager }) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleAccept = async () => {
    setIsLoading(true);
    try {
      await manager.accept({});
    } catch {
      setIsLoading(false);
    }
  };

  const handleDeny = async () => {
    setIsLoading(true);
    try {
      await manager.deny({});
    } catch {
      setIsLoading(false);
    }
  };

  const scopes: any[] = manager.screen?.scopes ?? [];
  const hideScopes: boolean = manager.screen?.hideScopes ?? false;

  return (
    <ScreenLayout showBack={false}>
      <h1 className="text-2xl font-bold text-gray-900 mb-2">
        {manager.screen?.texts?.title ?? 'Authorise Access'}
      </h1>
      <p className="text-gray-600 mb-6">
        {manager.screen?.texts?.description ?? 'An application is requesting access to your account.'}
      </p>
      <ErrorMessageNew errors={manager.transaction?.errors} />

      {!hideScopes && scopes.length > 0 && (
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-6">
          <p className="text-sm font-semibold text-gray-700 mb-3">
            {manager.screen?.texts?.scopesSectionTitle ?? 'This will allow access to:'}
          </p>
          <ul className="space-y-2">
            {scopes.map((scope: any, i: number) => (
              <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                <svg className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: "var(--brand-primary)" }}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                {scope.description ?? scope.name}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="space-y-3">
        <GreenButton onClick={handleAccept} disabled={isLoading}>
          {manager.screen?.texts?.acceptButtonText ?? 'Allow'}
        </GreenButton>
        <WhiteButton onClick={handleDeny} disabled={isLoading}>
          {manager.screen?.texts?.denyButtonText ?? 'Deny'}
        </WhiteButton>
      </div>
    </ScreenLayout>
  );
};
