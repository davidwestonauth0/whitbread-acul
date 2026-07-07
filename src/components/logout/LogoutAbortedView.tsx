import React from 'react';
import { ScreenLayout } from '../ScreenLayout';
import GreenButton from '../GreenButton';

type LogoutAbortedViewProps = { logoutAbortedManager: any };

export const LogoutAbortedView: React.FC<LogoutAbortedViewProps> = ({ logoutAbortedManager }) => (
  <ScreenLayout showBack={false}>
    <div className="text-center py-4">
      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
        <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      </div>
      <h1 className="text-2xl font-bold text-gray-900 mb-3">
        {logoutAbortedManager.screen?.texts?.title ?? "You're still signed in"}
      </h1>
      <p className="text-gray-600 mb-8">
        {logoutAbortedManager.screen?.texts?.description ?? 'Your sign out was cancelled. You are still logged in to your account.'}
      </p>
      <a href={logoutAbortedManager.screen?.links?.back_to_app ?? "/"} className="block w-full">
        <GreenButton>{logoutAbortedManager.screen?.texts?.backToSiteText ?? 'Continue'}</GreenButton>
      </a>
    </div>
  </ScreenLayout>
);
