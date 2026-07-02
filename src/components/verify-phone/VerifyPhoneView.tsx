// components/LoginView.tsx
import React from 'react';
import { VerifyPhoneForm } from './VerifyPhoneForm';
// import { PasskeyButton } from './PasskeyButton';
import { ErrorMessageNew } from '../ErrorMessageNew';
import { ScreenLayout } from '../ScreenLayout';


type VerifyPhoneViewProps = {
  verifyPhoneManager: any; // Replace 'any' with proper type from your auth0-acul-js library
  onContinue: (code: string) => void;
  onBack: () => void;
  onResend: () => void;
};

export const VerifyPhoneView: React.FC<VerifyPhoneViewProps> = ({
  verifyPhoneManager,
  onContinue,
  onResend,
  onBack
}) => (
  <ScreenLayout>
    <h2 className="text-3xl font-bold mb-6">{verifyPhoneManager.screen.texts?.title ?? 'Verify your phone number'}</h2>

    <VerifyPhoneForm
      onContinue={onContinue}
      onBack={onBack}
      onResend={onResend}
    />

    <div className="border-t border-gray-300 my-4" />

    <ErrorMessageNew title="An error occurred" errors={verifyPhoneManager.transaction.errors} />
  </ScreenLayout>
);
