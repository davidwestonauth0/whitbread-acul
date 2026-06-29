import React from 'react';
import { ScreenLayout } from '../ScreenLayout';
import GreenButton from '../GreenButton';

type LogoutCompleteViewProps = { logoutCompleteManager: any };

export const LogoutCompleteView: React.FC<LogoutCompleteViewProps> = ({ logoutCompleteManager }) => (
  <ScreenLayout showBack={false}>
    <div className="text-center py-4">
      <div className="w-16 h-16 bg-[#511E61]/10 rounded-full flex items-center justify-center mx-auto mb-6">
        <svg className="w-8 h-8 text-[#511E61]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      </div>
      <h1 className="text-2xl font-bold text-gray-900 mb-3">
        {logoutCompleteManager.screen?.texts?.title ?? "You've been signed out"}
      </h1>
      <p className="text-gray-600 mb-8">
        {logoutCompleteManager.screen?.texts?.description ?? 'You have been successfully signed out of your account.'}
      </p>
      <a href="https://hotelzero.westondemos.co.uk/" className="block w-full">
        <GreenButton>Return to site</GreenButton>
      </a>
    </div>
  </ScreenLayout>
);
