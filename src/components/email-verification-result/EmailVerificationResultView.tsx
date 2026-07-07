import React from 'react';
import { ScreenLayout } from '../ScreenLayout';
import GreenButton from '../GreenButton';

type EmailVerificationResultViewProps = { manager: any };

export const EmailVerificationResultView: React.FC<EmailVerificationResultViewProps> = ({ manager }) => {
  const hasErrors = manager.transaction?.errors?.length > 0;

  return (
    <ScreenLayout showBack={false}>
      <div className="text-center py-4">
        <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 ${hasErrors ? 'bg-red-100' : 'bg-green-100'}`}>
          {hasErrors ? (
            <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          )}
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-3">
          {manager.screen?.texts?.title ?? (hasErrors ? 'Verification failed' : 'Email verified')}
        </h1>
        <p className="text-gray-600 mb-8">
          {manager.screen?.texts?.description ?? (hasErrors
            ? 'We could not verify your email address. The link may have expired or already been used.'
            : 'Your email address has been successfully verified.'
          )}
        </p>
        {hasErrors && manager.transaction.errors.map((err: any, i: number) => (
          <p key={i} className="text-sm text-red-600 mb-2">{err.message}</p>
        ))}
        {manager.screen?.links?.back_to_app ? (
          <a href={manager.screen.links.back_to_app} className="block w-full">
            <GreenButton>{manager.screen?.texts?.backToLoginLinkText ?? 'Continue'}</GreenButton>
          </a>
        ) : (
          <a href={manager.screen?.links?.back_to_app ?? "/"} className="block w-full">
            <GreenButton>{manager.screen?.texts?.backToSiteText ?? 'Continue'}</GreenButton>
          </a>
        )}
      </div>
    </ScreenLayout>
  );
};
