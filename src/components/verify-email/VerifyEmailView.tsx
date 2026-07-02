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
    <h2 className="text-2xl font-bold text-gray-900 mb-2">{verifyEmailManager.screen.texts.title}</h2>

    <p className="text-gray-600 mb-6">{verifyEmailManager.screen.texts.emailDescription} <b>{verifyEmailManager.screen.data.username}</b></p>
    <ErrorMessageNew title="An error occurred" errors={verifyEmailManager.transaction.errors} />
    <VerifyEmailForm
      verifyEmailManager={verifyEmailManager}
    />
  </ScreenLayout>
);
