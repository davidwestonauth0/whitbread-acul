// components/LoginView.tsx
import React from 'react';
import { VerifyEmailForm } from './VerifyEmailForm';
// import { PasskeyButton } from './PasskeyButton';
import { ErrorMessageNew } from '../ErrorMessageNew';
import { ScreenLayout } from '../ScreenLayout';


type VerifyEmailViewProps = {
  verifyEmailManager: any; // Replace 'any' with proper type from your auth0-acul-js library
};

export const VerifyEmailView: React.FC<VerifyEmailViewProps> = ({
  verifyEmailManager
}) => (
  <ScreenLayout>
    <h2 className="text-xl text-center font-bold mb-6">{verifyEmailManager.screen.texts.title}</h2>

    <p>{verifyEmailManager.screen.texts.emailDescription} <b>{verifyEmailManager.screen.data.username}</b></p>
    <ErrorMessageNew title="An error occurred" errors={verifyEmailManager.transaction.errors} />
    <div className="mt-4 space-y-2"></div>
    <VerifyEmailForm
      verifyEmailManager={verifyEmailManager}
    />
  </ScreenLayout>
);
